import fs from 'node:fs';
import path from 'node:path';

export interface ImageDimensions {
  width: number;
  height: number;
}

const dimensionCache = new Map<string, ImageDimensions | null>();
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function parsePng(buf: Buffer): ImageDimensions | null {
  if (buf.length < 24) return null;
  if (buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) return null;
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20)
  };
}

function parseExifOrientation(buf: Buffer, segStart: number, segEnd: number): number | null {
  // Expected: "Exif\0\0" (6 bytes) + TIFF header (8 bytes)
  if (segStart + 14 > segEnd || segEnd > buf.length) return null;
  if (buf.toString('ascii', segStart, segStart + 6) !== 'Exif\0\0') return null;

  const tiffStart = segStart + 6;
  const endian = buf.toString('ascii', tiffStart, tiffStart + 2);
  const littleEndian = endian === 'II';
  if (!littleEndian && endian !== 'MM') return null;

  const readU16 = (off: number) => (littleEndian ? buf.readUInt16LE(off) : buf.readUInt16BE(off));
  const readU32 = (off: number) => (littleEndian ? buf.readUInt32LE(off) : buf.readUInt32BE(off));

  if (readU16(tiffStart + 2) !== 42) return null;
  const ifd0Offset = readU32(tiffStart + 4);
  const ifdStart = tiffStart + ifd0Offset;
  if (ifdStart + 2 > segEnd) return null;

  const entryCount = readU16(ifdStart);
  for (let i = 0; i < entryCount; i += 1) {
    const entry = ifdStart + 2 + i * 12;
    if (entry + 12 > segEnd) break;
    const tag = readU16(entry);
    if (tag === 0x0112) {
      return readU16(entry + 8);
    }
  }
  return null;
}

function parseJpeg(buf: Buffer): ImageDimensions | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  let orientation: number | null = null;

  while (offset + 2 <= buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (offset + 1 < buf.length && buf[offset + 1] === 0xff) {
      offset += 1;
    }
    if (offset + 1 >= buf.length) break;
    const marker = buf[offset + 1];

    // Standalone length-less markers: stuffed 0x00, TEM (0x01), RST0..RST7 (0xD0..0xD7), SOI (0xD8)
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }
    // EOI (0xD9) or SOS (0xDA)
    if (marker === 0xd9 || marker === 0xda) break;

    if (offset + 4 > buf.length) break;
    const length = buf.readUInt16BE(offset + 2);
    if (length < 2) break;

    const segStart = offset + 4;
    const segEnd = Math.min(offset + 2 + length, buf.length);

    // APP1 (EXIF)
    if (marker === 0xe1 && orientation === null) {
      orientation = parseExifOrientation(buf, segStart, segEnd);
    }

    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      const swapped = orientation !== null && orientation >= 5 && orientation <= 8;
      return swapped ? { width: height, height: width } : { width, height };
    }
    offset += 2 + length;
  }
  return null;
}

function parseWebp(buf: Buffer): ImageDimensions | null {
  if (buf.length < 25) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X' && buf.length >= 30) {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === 'VP8 ' && buf.length >= 30) {
    if (buf[23] !== 0x9d || buf[24] !== 0x01 || buf[25] !== 0x2a) return null;
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff
    };
  }
  if (chunk === 'VP8L' && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1
    };
  }
  return null;
}

export function getImageDimensions(src?: string): ImageDimensions | undefined {
  if (!src || !src.startsWith('/')) return undefined;
  const cleanSrc = src.split(/[?#]/, 1)[0];
  if (!cleanSrc) return undefined;

  if (dimensionCache.has(cleanSrc)) {
    return dimensionCache.get(cleanSrc) ?? undefined;
  }

  let decoded: string;
  try {
    decoded = decodeURIComponent(cleanSrc);
  } catch {
    dimensionCache.set(cleanSrc, null);
    return undefined;
  }

  const normalized = path.normalize(decoded).replace(/^\/+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, normalized);
  if (!fullPath.startsWith(PUBLIC_DIR + path.sep) || !fs.existsSync(fullPath)) {
    dimensionCache.set(cleanSrc, null);
    return undefined;
  }

  try {
    const buf = fs.readFileSync(fullPath);
    const dims = parsePng(buf) || parseJpeg(buf) || parseWebp(buf);
    dimensionCache.set(cleanSrc, dims);
    return dims ?? undefined;
  } catch {
    dimensionCache.set(cleanSrc, null);
    return undefined;
  }
}
