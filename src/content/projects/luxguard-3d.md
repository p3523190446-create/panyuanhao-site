---
title: '《光盾感知 LuxGuard-3D》极端光照边缘三维感知与光学可靠性门控框架'
subtitle: '遇到逆光刺眼时自动识别“看不清了”，提醒机器人减速或改用超声波 / 激光测距'
category: 'AI 与算法'
featured: false
order: 7
period: '2026.12'
context: '边缘机器人视觉可靠性探索工程'
role: '独立架构设计、门控算法、消融基准与遥测面板开发'
status: '仿真基线与 16/16 单测完备 · HDR 真机对照筹备中'
summary: '针对逆光门口、迎面眩光与室内深阴影导致单目深度估计失真和“假畅通”误判，提出像素级光学可靠性门控（OpticalReliabilityGate），输出三级导航安全状态并配套 6 管线×4 光照阶梯自动消融基准与来源隔离遥测面板。'
verification: '已通过 16/16 pytest 单元与基准测试，并生成 6 管线×4 光照阶梯定量消融图表。所有当前数值均来自 SYNTHETIC_SIMULATION（4 阶合成光照压力仿真），尚未完成真实相机与 CUDA 深度模型实拍对照；120dB HDR 工业相机（AUL031-Y USB 3.0 UYVY）与普通 8-bit 相机双摄对照为下一阶段计划。'
stack:
  - 'Python / OpenCV'
  - '光学可靠性门控'
  - 'Depth Anything V2 接口'
  - 'FastAPI 遥测面板'
  - '6×4 消融基准'
coverImage: '/images/projects/luxguard-metrics.png'
coverAlt: '《光盾感知 LuxGuard-3D》6 套感知管线在 4 阶合成光照压力下的四维消融柱状图'
galleryTitle: '合成光照阶梯消融实验与量化对比图表'
gallery:
  - src: '/images/projects/luxguard-metrics.png'
    tag: '四维消融柱状图'
    caption: '6 套感知管线在 4 阶光照压力（正常/逆光/眩光/暗部）下的过曝率、平面畸变、召回率与假安全率对比（合成仿真）'
  - src: '/images/projects/luxguard-ablation.png'
    tag: '6×4 量化热力图'
    caption: '6 套管线×4 阶光照汇总指标热力图；强眩光下软件增强虽也能触发安全状态，但无法消除约 2.6 m 物理深度畸变，门控层针对不可逆高光死白降权'
metrics:
  - value: '6 × 4'
    label: '管线×光照阶梯矩阵'
    note: '覆盖 LDR 原生/CLAHE/Retinex/门控与 HDR 对照'
  - value: '1.00 → 0.00'
    label: '强眩光假安全率（仿真）'
    note: '合成压力基准下门控拦截过曝幻觉（非真机）'
  - value: '3 级门控'
    label: '正常 / 减速 / 暂停改测距'
    note: '已抽象 ROS2 / Nav2 回调契约（待实机联调）'
  - value: '16 / 16'
    label: 'pytest 自动化单测'
    note: '核心门控、消融统计与来源徽标校验全通过'
roleSpotlight:
  badge: '独立设计与开发 · 光学可靠性门控底座'
  teamSize: '个人前沿技术探索工程'
  summary: '从智能车与移动机器人面对强逆光和昏暗过道的真实痛点出发，独立搭建传感器适配层、光学可靠性门控核心与 6×4 消融评测面板，为后续真机双摄对照与《天枢智控》视觉验真升级做技术储备。'
  myContributions:
    - '建立“可救暗部噪声”与“不可逆 255 高光饱和”双失效模型，实现逐像素可靠性权重图（[0,1]）与三级安全状态输出。'
    - '完成低耦合三层框架解耦（适配与基准层无状态，门控时序项维护滑动帧窗口），已抽象 ROS2 rclpy 回调接口契约（待实机联调）。'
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
    detail: 'TRUSTED（正常通行）、DEGRADED（减速谨慎）、UNTRUSTED_HOLD（暂停并改用超声/激光测距）。'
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

《光盾感知》将高光死白区降权封存并向规划层发出切换信号，优先依赖超声波 / 激光测距（ToF）等物理传感器——这与《帧序智护》的“迟帧止错”一脉相承，从时间维度延伸到光学与空间维度。

## 数据来源与客观边界

- **合成仿真基线结果（待真实相机验证）**：在 4 阶合成光照压力仿真（轻量代理深度接口）下，软件增强可提升暗部召回（Retinex 0.00→1.00），但无法消除强眩光 25.8% 过曝与约 2.6 m 平面畸变；可靠性门控将强眩光假安全率从 1.00 降至 0.00（该极值仅反映门控逻辑边界）。
- **未完成边界**：上述指标均标注为 `SYNTHETIC_SIMULATION`。120dB HDR 工业相机（`AUL031-Y`）与普通 8-bit USB 摄像头的双摄实拍对照、以及完整 Depth Anything V2 / YOLO CUDA 推理仍待真机采集阶段完成。
