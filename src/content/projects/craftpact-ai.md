---
title: '《微匠智契 CraftPact AI》数字契约工作台'
subtitle: '让小微维修师傅与普通顾客“先说清风险与报价，再签字动手”的防争议网页工具'
category: 'Web 与产品'
featured: true
order: 6
period: '2026.11'
context: '2026 Qoder 高校创造力大赛（团队 ID: 1404772）'
role: '独立全栈设计与 5 轮交互减法调优'
status: 'v5.0 已封版 · 在线可体验'
summary: '针对小微维修口头承诺扯皮痛点，将风险对齐与手写签字固化为带 SHA-256 防篡改校验的高清契约长图与语音工具。'
verification: '已通过桌面端（1280×800）与移动端（390×844、360×740）Chromium 全流程实测、SVG 部位点选、旧伤标记拖拽、平滑签名、1200×5933 高清长图合成及 SHA-256 篡改报警验证；微信内置浏览器长按存图与真机外放声音待真机复核。'
stack:
  - 'React + TypeScript'
  - 'SVG 交互图解'
  - 'Canvas 签字合成'
  - 'Web Crypto SHA-256'
  - 'Web Speech 播报'
coverImage: '/images/projects/craftpact-desktop.png'
coverAlt: '《微匠智契》桌面端首页实测截图：展示“哪里不对劲”部件交互示意图、风险告警胶囊与右侧实时契约小票'
galleryTitle: '产品界面与防争议链路实测'
gallery:
  - src: '/images/projects/craftpact-desktop.png'
    tag: 'v5.0 封版界面'
    caption: '《微匠智契》桌面端工作台：左侧交互式故障部位点选与告警胶囊，右侧实时同步契约小票'
metrics:
  - value: 'v5.0'
    label: '五轮减法迭代封版'
    note: '已上线公网可交互体验版'
  - value: 'SHA-256'
    label: '数据包防篡改校验'
    note: '单数字改动即触发验真警报'
  - value: '360–1280px'
    label: '全端零溢出适配'
    note: '桌面端与极窄屏移动端均通过实测'
  - value: '4 步闭环'
    label: '修前说清留痕流程'
    note: '症状 → 对齐 → 核验 → 长图凭据'
roleSpotlight:
  badge: '独立全栈开发 · 产品定义与 UX 打磨'
  teamSize: '单人独立参赛作品（ID: 1404772）'
  summary: '基于此前做实体手机维修小程序的真实门店观察，独立完成《微匠智契》从问题提炼、五轮界面减法重构、离线加密凭据合成到极窄屏兼容性调优的全栈交付。'
  myContributions:
    - '重构“交互式故障图解 + 实时契约小票”双栏体验，把专业维修黑话翻译成普通顾客一眼能看懂的风险提示（如进水黑屏严禁插电）。'
    - '独立实现正背面外观旧伤点击拖拽标注、双入口现场照片打标、二次贝塞尔平滑手写签名以及面向长辈用户的语音朗读功能。'
    - '基于浏览器原生 Web Crypto API 合成带时间戳与 SHA-256 摘要的离线防篡改数据包（craftpact-contract-v1）及 1200×5933 高清契约长图。'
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
    name: '旧伤打标与平滑签字引擎'
    category: 'Canvas 留痕'
    summary: '支持正背面划痕点拖拽标记与二次贝塞尔平滑签名，解决移动端签字锯齿与误触滚动。'
    collaboration: '将外观标注图层与签名图层汇总至长图与防篡改合成器（C3）。'
  - code: 'C3'
    name: 'SHA-256 防篡改凭据合成'
    category: '离线验真'
    summary: '零后端依赖在浏览器本地生成 1200px 高清契约长图与带摘要校验的 JSON 凭据。'
    collaboration: '任何一方事后修改报价或备注中哪怕一个数字，重新导入验真器即刻红字告警。'
reports:
  - title: '产品迭代复盘｜从 v1.0 表单堆砌到 v5.0 防争议工作台的五轮减法'
    tag: 'UX 演进'
    summary: '记录如何删掉冗余配置栏、修复窄屏软键盘遮挡并把“长辈语音确认”做成一线可用功能。'
    sections:
      - heading: 'v1.0 → v5.0 关键重构节点'
        bullets:
          - '砍掉复杂后台账本与繁琐表单，聚焦“修前 60 秒说清风险与封顶价”单一高频动作。'
          - '针对 360×740 极窄屏与移动端虚拟键盘弹出遮挡签名区的问题进行多轮实测修复。'
          - '在文档与长图底部明确标识“应用内确认，非法律签署”，严守真实边界。'
demoUrl: 'https://craftpact-ai-boaxgqj25nd.qoder.website'
repoUrl: 'https://github.com/p3523190446-create/craftpact-ai'
---

## 在线直接体验

- [打开《微匠智契 CraftPact AI》修手机防争议契约网站（公网可体验）](https://craftpact-ai-boaxgqj25nd.qoder.website)

## 背景与痛点

线下维修门店与个人客户沟通时，常常因为一句“先帮我看看，能修就修”，在进水主板风险、旧伤划痕归属和最终封顶价上产生争议；长辈客户更难读懂密密麻麻的制式免责条款。

## 核心做法与我的职责

一人完成产品定位、五轮界面减法重构与移动端防坑调优，把整个“修前对齐”过程浓缩进一个免安装、可离线生成高清长图与防篡改哈希凭据的网页工具中，欢迎点击右上角「打开在线演示」直接体验。
