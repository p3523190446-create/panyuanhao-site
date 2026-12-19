---
title: '《微匠智契 CraftPact AI》数字契约工作台'
subtitle: '让小微维修师傅与普通顾客“先说清风险与报价，再签字动手”的防争议网页工具'
category: 'Web 与产品'
featured: true
order: 6
period: '2026.11'
context: '2026 Qoder 高校创造力大赛（参赛编号: 1404772）'
role: '独立全栈设计与 5 轮交互减法调优'
status: 'v5.0 已封版 · 在线可体验'
summary: '针对小微维修口头承诺扯皮痛点，将风险对齐与手写签字固化为带 SHA-256 完整性摘要的高清契约长图与语音工具。'
verification: '已完成桌面端与主流窄屏移动端全流程交互验证，覆盖 SVG 部位点选、白话风险对齐、旧伤拖拽标注、平滑手写签名、高清契约长图导出及 SHA-256 篡改告警。'
stack:
  - 'React + TypeScript'
  - 'SVG 交互图解'
  - 'Canvas 签字合成'
  - 'Web Crypto SHA-256'
  - 'Web Speech 播报'
  - '本地规则图谱 + 可选 LLM 深化研判'
coverImage: '/images/projects/craftpact-desktop.png'
coverAlt: '《微匠智契》桌面端三栏契约工作台截图：左栏风险告警与排查优先级，中栏交互式手机部件点选示意图，右栏实时同步契约小票'
galleryTitle: '产品界面与防争议链路实测'
gallery:
  - src: '/images/projects/craftpact-desktop.png'
    tag: 'v5.0 封版界面'
    caption: '《微匠智契》三栏工作台：左栏风险告警与排查优先级、中栏部位点选示意图、右栏实时契约小票'
metrics:
  - value: 'v5.0'
    label: '五轮减法迭代封版'
    note: '已上线公网可交互体验版'
  - value: 'SHA-256'
    label: '完整性摘要比对'
    note: '与留存凭据比对即可发现单数字改动'
  - value: '本地零上传'
    label: '浏览器离线合成凭据'
    note: '无需后端托管，数据留存在本机'
  - value: '4 步闭环'
    label: '修前说清留痕流程'
    note: '症状 → 对齐 → 核验 → 长图凭据'
roleSpotlight:
  badge: '独立全栈开发 · 产品定义与 UX 打磨'
  teamSize: '单人独立参赛作品'
  summary: '基于此前做实体手机维修小程序的真实门店观察，独立完成《微匠智契》从问题提炼、五轮界面减法重构、离线加密凭据合成到极窄屏兼容性调优的全栈交付。'
  myContributions:
    - '重构“交互式故障图解 + 实时契约小票”双栏体验，把专业维修黑话翻译成普通顾客一眼能看懂的风险提示（如进水黑屏严禁插电）。'
    - '独立实现正背面外观旧伤点击拖拽标注、双入口现场照片打标、二次贝塞尔平滑手写签名以及面向长辈用户的语音朗读功能。'
    - '基于浏览器原生 Web Crypto API 合成带时间戳与 SHA-256 摘要的离线防篡改 JSON 凭据及 1200px 宽高清契约长图。'
architectureFlow:
  - step: '01 / 症状定位'
    title: 'SVG 部位点选'
    detail: '点击机身/设备部位自动带出常见故障与高危操作告警。'
  - step: '02 / 风险对齐'
    title: '白话小票与语音'
    detail: '右侧实时生成费用封顶与风险清单，支持长辈语音播报。'
  - step: '03 / 旧伤留证'
    title: '标注与拍照留痕'
    detail: '拖拽标记原有划痕与拍照附图，提前划清修前外观边界。'
  - step: '04 / 签字封存'
    title: 'SHA-256 长图凭据'
    detail: '贝塞尔平滑签字并合成带防篡改摘要的高清长图与 JSON 包。'
modules:
  - code: 'C1'
    name: 'SVG 故障交互示意图'
    category: '交互采集'
    summary: '让不会描述硬件术语的顾客直接用手指“点出哪里坏了”，自动弹出高风险提醒。'
    collaboration: '点选结果实时注入契约小票引擎（C2）并联动风控条款生成。'
  - code: 'C2'
    name: '白话小票与风险研判引擎'
    category: '语义对齐'
    summary: '默认运行本地确定性规则图谱实现毫秒级风险解析与大白话翻译（零数据外传），可选接入通义千问 / DeepSeek 深化研判（公网演示版默认不托管云端密钥）并配语音播报。'
    collaboration: '汇总症状与费用封顶条款，与旧伤标注和签名图层（C3）共同送入凭据合成器（C4）。'
  - code: 'C3'
    name: '旧伤打标与平滑签字引擎'
    category: 'Canvas 留痕'
    summary: '支持正背面划痕点拖拽标记与二次贝塞尔平滑签名，解决移动端签字锯齿与误触滚动。'
    collaboration: '将外观标注图层与签名图层汇总至长图与防篡改合成器（C4）。'
  - code: 'C4'
    name: 'SHA-256 防篡改凭据合成'
    category: '离线验真'
    summary: '零后端依赖在浏览器本地生成 1200px 高清契约长图与带 SHA-256 完整性摘要的 JSON 凭据。'
    collaboration: '与此前单独留存的长图或备份摘要比对，改动报价或备注中任意数字即刻触发不一致告警（非密码学数字签名，仅作篡改检测）。'
reports:
  - title: '产品迭代复盘｜从 v1.0 表单堆砌到 v5.0 防争议工作台的五轮减法'
    tag: 'UX 演进'
    summary: '记录如何删掉冗余配置栏、修复窄屏软键盘遮挡并把“长辈语音确认”做成一线可用功能。'
    sections:
      - heading: 'v1.0 → v5.0 关键重构节点'
        bullets:
          - '砍掉复杂后台账本与繁琐表单，聚焦“修前 60 秒说清风险与封顶价”单一高频动作。'
          - '针对 360×740 极窄屏与移动端虚拟键盘弹出遮挡签名区的问题进行多轮实测修复。'
          - '在契约长图底部明确标注“修前沟通留痕，非电子法律签署”，清晰界定工具的沟通辅助定位。'
liveEmbed:
  title: '《微匠智契 CraftPact AI》在线实时工作台'
  badge: '公网实时交互'
  description: '下方已内嵌公网真实运行的《微匠智契》页面，可直接跳过开场或按步骤体验部位点选、白话对照、旧伤标注与手写签字；如需更大视野可点右上角新窗口全屏打开。'
  url: 'https://craftpact-ai-boaxgqj25nd.qoder.website'
  openLabel: '新窗口全屏打开 ↗'
demoUrl: 'https://craftpact-ai-boaxgqj25nd.qoder.website'
repoUrl: 'https://github.com/p3523190446-create/craftpact-ai'
---

## 在线直接体验

- [打开《微匠智契 CraftPact AI》手机与数码维修防争议契约网站（公网可体验）](https://craftpact-ai-boaxgqj25nd.qoder.website)

## 背景与痛点

线下维修门店与个人客户沟通时，常常因为一句“先帮我看看，能修就修”，在进水主板风险、旧伤划痕归属和最终封顶价上产生争议；长辈客户更难读懂密密麻麻的制式免责条款。

## 核心做法与我的职责

一人完成产品定位、五轮界面减法重构与移动端防坑调优，把整个“修前对齐”过程浓缩进一个免安装、可离线生成高清长图与防篡改哈希凭据的网页工具中，已在上方嵌入公网实时版本，可直接交互体验。
