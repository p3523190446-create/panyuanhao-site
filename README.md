# 知行空间 · 潘元昊个人工程档案站

已上线的纯静态个人项目档案与成长轨迹站（[`https://panyuanhao.com`](https://panyuanhao.com)），采用 **Industrial Day (A) 工业浅色 × Precision Dark (B) 暗夜终端** 双主题工业骨架，纯静态产物输出至 `dist/`，零重型前端框架运行时、零外部字体 CDN、零私密数据库。

## 设计体系与工程底座

- **设计规范**：详见 [`DESIGN.md`](./DESIGN.md)（32px 工程坐标网格、物理规格铭牌、精密规格卡、浅色冷灰 `#F2F2F0` + 信号橙 `#FF4D00` / 深色炭黑 `#0A0B0D` + 冰蓝 `#38BDF8`）。
- **工程骨架**：基于 MIT 开源 Astro 5 模板 [`devaradise/devolio`](https://github.com/devaradise/devolio)（保留原始 [`LICENCE`](./LICENCE)）深度重构。
- **本地打包字体**：`@fontsource/inter` 与 `@fontsource/jetbrains-mono` 配合系统 CJK 字体栈，离线可用、无站外字体请求。
- **原生 Web 交互**：Astro `<ClientRouter />` 过渡、全站 `/` 快捷检索与 URL 可分享筛选（`?cat=&q=`）、按需加载手风琴台账、原生 `<dialog>` 看图放大器（支持 1:1 原图缩放、开原图与移动端滑动切图）、长篇详情页吸顶章节导览条，以及面向导师与招聘方的 `@media print` 纸面 / PDF 档案导出（打印时自动展开全部 `<details>` 证据层）。

## 本地运行与构建

```bash
npm install
npm run dev      # 本地开发预览
npm run build    # astro check 类型校验 + 生产构建到 dist/
npm run preview  # 本地预览生产构建产物
```

## 内容维护：新增项目档案

在 `src/content/projects/` 下新增一个 `.md` 文件（字段定义见 `src/content.config.ts`），运行 `npm run build` 即可自动生成总目条目、分类统计、站点地图与 `/projects/<slug>/` 详情页。

## 在线部署（阿里云 ESA Pages）

- 正式域名：`https://panyuanhao.com`（已完成 ICP 备案并稳定在线）
- GitHub 仓库：`https://github.com/p3523190446-create/panyuanhao-site`（生产分支 `main`）
- 构建参数：包管理器 `npm`（基于 `package-lock.json`）、构建命令 `npm run build`、输出目录 `dist`
