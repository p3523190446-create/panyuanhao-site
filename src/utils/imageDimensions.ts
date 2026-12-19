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

function parseJpeg(buf: Buffer): ImageDimensions | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    let marker = buf[offset + 1];
    while (marker === 0xff && offset + 2 < buf.length) {
      offset += 1;
      marker = buf[offset + 1];
    }
    if (marker === 0xd9 || marker === 0xda) break;
    if (offset + 4 > buf.length) break;
    const length = buf.readUInt16BE(offset + 2);
    if (length < 2) break;
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 9 <= buf.length) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7)
      };
    }
    offset += 2 + length;
  }
  return null;
}

function parseWebp(buf: Buffer): ImageDimensions | null {
  if (buf.length < 30) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === 'VP8 ' && buf.length >= 30) {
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
  if (dimensionCache.has(src)) {
    return dimensionCache.get(src) ?? undefined;
  }

  const normalized = path.normalize(src).replace(/^\/+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, normalized);
  if (!fullPath.startsWith(PUBLIC_DIR + path.sep) || !fs.existsSync(fullPath)) {
    dimensionCache.set(src, null);
    return undefined;
  }

  try {
    const buf = fs.readFileSync(fullPath);
    const dims = parsePng(buf) || parseJpeg(buf) || parseWebp(buf);
    dimensionCache.set(src, dims);
    return dims ?? undefined;
  } catch {
    dimensionCache.set(src, null);
    return undefined;
  }
}
