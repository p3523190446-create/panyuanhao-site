---
title: '《光盾感知 LuxGuard-3D》极端光照边缘三维感知与光学可靠性门控框架'
subtitle: '区分“软件可救暗部”与“物理不可逆高光饱和”，为边缘机器人提供三级光学安全状态门控'
category: 'AI 与算法'
featured: false
order: 7
period: '2026.12'
context: '边缘机器人视觉可靠性探索工程'
role: '独立架构设计、门控算法、消融基准与遥测面板开发'
status: '仿真基线与 16/16 单测完备 · HDR 真机对照筹备中'
summary: '针对逆光门口、迎面眩光与室内深阴影导致单目深度估计失真和“假畅通”误判，提出像素级光学可靠性门控（OpticalReliabilityGate），输出三级导航安全状态并配套 6 管线×4 光照阶梯自动消融基准与来源隔离遥测面板。'
verification: '已通过 16/16 pytest 单元与基准测试，并生成 6 管线×4 光照阶梯定量消融图表。所有当前数值均明确标注来自 SYNTHETIC_SIMULATION（4 阶合成光照压力仿真），绝不冒充真机实拍；120dB HDR 工业相机（AUL031-Y USB 3.0 UYVY）与普通 8-bit 相机实拍对照实验为下一阶段计划。'
stack:
  - 'Python / OpenCV'
  - '光学可靠性门控'
  - 'Depth Anything V2 接口'
  - 'FastAPI 遥测面板'
  - '6×4 消融基准'
coverImage: '/images/projects/luxguard-ablation.png'
coverAlt: '《光盾感知 LuxGuard-3D》光学可靠性门控消融实验图表（合成光照压力仿真基线，明确标注数据来源）'
galleryTitle: '合成光照阶梯消融实验与量化对比图表'
gallery:
  - src: '/images/projects/luxguard-ablation.png'
    tag: '仿真消融曲线'
    caption: '光学可靠性门控消融对比：在强逆光/眩光过曝区域分离可救暗部与不可逆饱和，抑制“假畅通”误判'
  - src: '/images/projects/luxguard-metrics.png'
    tag: '6×4 量化矩阵'
    caption: '6 套感知管线在 4 阶光照压力（正常/逆光/眩光/暗部）下的过曝率、平面畸变 RMSE、召回率与假安全率对比'
metrics:
  - value: '6 × 4'
    label: '管线×光照阶梯矩阵'
    note: '覆盖 LDR 原生/CLAHE/Retinex/门控与 HDR 对照'
  - value: '1.00 → 0.00'
    label: '强眩光假安全率（仿真）'
    note: '合成压力基准下门控拦截过曝幻觉（非真机）'
  - value: '3 级门控'
    label: 'TRUSTED / DEGRADED / HOLD'
    note: '直接对接 ROS2 / Nav2 限速与超声波兜底策略'
  - value: '16 / 16'
    label: 'pytest 自动化单测'
    note: '核心门控、消融统计与来源徽标校验全通过'
roleSpotlight:
  badge: '独立设计与开发 · 光学可靠性门控底座'
  teamSize: '个人前沿技术探索工程'
  summary: '从智能车与移动机器人面对强逆光和昏暗过道的真实痛点出发，独立搭建传感器适配层、光学可靠性门控核心与 6×4 消融评测面板，为后续真机双摄对照与《天枢智控》视觉验真升级做技术储备。'
  myContributions:
    - '建立“可救暗部噪声”与“不可逆 255 高光饱和”双失效模型，实现逐像素可靠性权重图（[0,1]）与三级安全状态输出。'
    - '完成无状态三层框架解耦（传感器/回放适配器、感知与门控核心、基准与 FastAPI 遥测面板），支持 ROS2 rclpy 回调直连复用。'
    - '固化严格的数据来源隔离徽标（SYNTHETIC_SIMULATION vs REAL_HARDWARE_CAPTURE），防止仿真曲线误标为实测。'
architectureFlow:
  - step: '01 / 输入适配'
    title: '相机 / 回放双源接入'
    detail: '支持普通 USB 相机、USB 3.0 UYVY HDR 工业相机与配对数据集回放。'
  - step: '02 / 增强对比'
    title: '可选暗部救回管线'
    detail: '并行支持无增强、CLAHE、MSR Retinex 与自动伽马暗部增强对照。'
  - step: '03 / 感知推断'
    title: '深度与目标检测接口'
    detail: '抽象 DepthEstimator 与 ObjectDetector，兼容轻代理与 RTX CUDA 完整推理。'
  - step: '04 / 光学门控'
    title: '像素级可靠性打分'
    detail: '对不可逆过曝饱和区域降权屏蔽，输出可靠净空得分与三级安全状态。'
  - step: '05 / 规划兜底'
    title: '限速或切换物理测距'
    detail: 'TRUSTED 正常通行，DEGRADED 限速谨慎，UNTRUSTED_HOLD 切回超声/ToF。'
modules:
  - code: 'L1'
    name: '传感器与配对回放适配层'
    category: '输入层'
    busOrInterface: 'OpenCV / FFmpeg UYVY / DatasetReplay'
    summary: '统一封装普通 LDR 摄像头与 120dB HDR 工业相机（含 USB2 带宽保护）的数据包契约。'
    collaboration: '为每个 FramePacket 强制携带 provenance 来源枚举，防止离线仿真与真机数据混淆。'
  - code: 'L2'
    name: 'OpticalReliabilityGate 核心门控'
    category: '安全核心'
    busOrInterface: 'reliability_map [0,1] · 3-Tier SafetyState'
    summary: '量化饱和像素比例、平面拟合残差（plane_warp_rmse）与时序闪烁，阻止过曝区域生成假深度悬崖。'
    collaboration: '在强眩光仿真阶梯下将假安全率（false_clear_rate）从 1.00 降至 0.00，同时保留暗部增强对目标召回的增益。'
  - code: 'L3'
    name: '消融基准与来源隔离遥测面板'
    category: '评测层'
    busOrInterface: 'luxguard bench-sim · FastAPI Dashboard'
    summary: '一键输出 6 管线×4 光照阶梯 JSON 报表与可视化对比图，并在界面顶部强显来源标签。'
    collaboration: '为后续接载 Windows RTX 5060 与 AUL031-Y 真机双摄采集协议提供开箱即用的评测底座。'
---

## 为什么做《光盾感知》

普通 8-bit 摄像头在门口逆光、地面反光或车灯眩光下容易出现像素饱和（`255` 截断）：**一旦光子信息丢失，任何后处理增强（如 CLAHE、Retinex）都无法无中生有**，甚至会把光晕放大成“虚假深坑”或把危险障碍误判成“前方畅通”。

《光盾感知》不试图强行用算法吹嘘“逆光无敌”，而是诚实地告诉下游控制规划器：**暗部低信噪比可以谨慎救回，高光死白必须降权封存并切回超声波/ToF 物理测距**——这与《帧序智护》的“迟帧止错”一脉相承，从时间维度的可靠性延伸到光学与空间维度。

## 数据来源与客观边界

- **仿真基线结论（已实测）**：在 4 阶合成光照压力仿真下，软件增强可提升暗部召回（Retinex 0.00→1.00），但无法消除强眩光 25.8% 过曝与 2.665m 平面畸变；可靠性门控将强眩光假安全率从 1.00 降至 0.00。
- **未完成边界**：上述指标均标注为 `SYNTHETIC_SIMULATION`。120dB HDR 工业相机（`AUL031-Y`）与普通 8-bit USB 摄像头的双摄实拍对照、以及完整 Depth Anything V2 / YOLO CUDA 推理仍待真机采集阶段完成。
