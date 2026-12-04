---
version: "alpha"
name: "知行空间 · Industrial Day (A) × Precision Dark (B)"
description: "以精密工业仪器手册（样张 A）为统一骨架，浅色采用冷灰工业纸面配信号橙，深色无缝切换至暗夜工程终端（样张 B）配冷青微光。"
colors:
  light-bg: "#F2F2F0"
  light-surface: "#E7E7E4"
  light-card: "#FFFFFF"
  light-ink: "#111110"
  light-accent: "#FF4D00"
  dark-bg: "#0A0B0D"
  dark-surface: "#111319"
  dark-card: "#161922"
  dark-ink: "#F4F5F8"
  dark-accent: "#38BDF8"
typography:
  display:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei UI, sans-serif"
    fontSize: "4.1rem"
    lineHeight: "1.12"
    letterSpacing: "0.01em"
  body:
    fontFamily: "Inter, PingFang SC, Microsoft YaHei UI, sans-serif"
    fontSize: "0.95rem"
    lineHeight: "1.75"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.85rem"
rounded:
  sm: "2px"
  md: "3px"
  lg: "4px"
spacing:
  section: "3.75rem"
  card: "1.25rem"
---

## 1. Subject, Audience & Primary Action

- **Subject**: 知行空间 · 潘元昊个人工程档案与代表作展示站（13 项软硬件/边缘 AI/开源工具与 2 份学院红章公示）。
- **Audience**: 竞赛评委、高校导师、工程强队队友与潜在合作/商业交付方。
- **Primary Action**: 首屏 3 秒读清主线定位与实绩铭牌，直达 4 项精选系统规格卡或按分类检索全部 13 项工程台账。

## 2. Aesthetic Direction & Dual-Theme Contrast

- **Base Skeleton (Specimen A)**: 32px 坐标网格头屏、右侧物理规格铭牌（`.spec-plate`）、2×2 精密规格卡（`.unit-card`）、2px–4px 方正小圆角与 1px 清晰边框。
- **Light Mode (A)**: `#F2F2F0` 哑光冷灰底 + `#111110` 墨黑 + `#FF4D00` 信号橙（小字文本使用 `#C23900` 满足 WCAG AA）。
- **Dark Mode (B)**: `#0A0B0D` 深空炭黑底 + `#111319` 暗面板 + `#38BDF8` 冷青终端强调 + 鼠标跟随微光（`[data-spot]`）。

## 3. CJK Typography & Anti-Slop Redlines

- 彻底移除暖纸陶土橙与 Newsreader 衬线标题，全部使用本地打包 `@fontsource/inter` + `@fontsource/jetbrains-mono` + 系统 CJK 栈（零外链 CDN）。
- 移除非顺序区块的全大写英文眉标与全页逐段 `.reveal` 延迟上滑动画。
- 严格遵守同实体图文归属，所有快捷搜索监听均判断 `!event.isComposing`。
