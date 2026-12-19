export const SITE_TITLE = '知行空间 · 潘元昊';
export const SITE_TAGLINE = '把想法，落在真实现场';
export const SITE_DESCRIPTION =
  '潘元昊（广东技术师范大学 2026 级智能科学与技术）的个人项目档案与成长轨迹，聚焦嵌入式硬件、边缘 AI 与工程交付闭环。';

export const AUTHOR = {
  name: '潘元昊',
  brand: '知行空间',
  school: '广东技术师范大学 · 2026 级智能科学与技术',
  location: '大湾区（广州 / 佛山）',
  direction: '智能硬件全栈与前线交付（FDE）方向',
  githubUrl: 'https://github.com/p3523190446-create',
  githubHandle: 'p3523190446-create',
  phone: '13925975818',
  email: 'p3523190446@gmail.com',
  wechat: 'p3523190446',
  emailNote: '',
  icpNumber: '粤ICP备2026151603号-2',
  icpUrl: 'https://beian.miit.gov.cn/'
};

export interface HonorItem {
  date: string;
  title: string;
  rank: string;
  role: string;
  projectSlug: string;
  projectTitle: string;
  note: string;
  docPdf: string;
  docPreview: string;
  docPreviewCaption: string;
}

export const HONORS: HonorItem[] = [
  {
    date: '2026.12.18',
    title: '数智家电大赛 · 特等奖（全场第一）',
    rank: '全场第 1 名 / 27 项报名、15 项线下路演（特等奖 6 项之首）',
    role: '项目队长 · 核心全栈架构、双 MCU 重构、多模态联调与线下路演答辩',
    projectSlug: 'tianshu-appliance',
    projectTitle: '《天枢智控》全无线多模态智能家居交互与执行核验机器人',
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 12 月 18 日红章公示；与队员唐义雄、徐晟桉、伊尔夏提组队参赛，沈卫强老师指导，本人主导全无线硬件重构、本地多模态大模型核验闭环、跨端控制面与现场答辩。',
    docPdf: '/docs/2026-smart-appliance-award-notice.pdf',
    docPreview: '/images/awards/smart-appliance-notice-p2.jpg',
    docPreviewCaption: '2026 年数智家电大赛结果公示（第 2 页：序号 1 潘元昊《天枢智控》特等奖）'
  },
  {
    date: '2026.11.20',
    title: '鸿蒙智联应用程序设计大赛 · 特等奖（全场第一）',
    rank: '全场第 1 名 / 30 项报名、24 项线下路演（特等奖 5 项之首）',
    role: '独立全栈完成（项目队长 · 架构、开发、真机联调与决赛路演）',
    projectSlug: 'hongyu-zhijing',
    projectTitle: '《鸿语知境》多模态具身服务机器人',
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 11 月 20 日红章公示；本人独立完成从系统设计、实车联调、设计报告到决赛路演全流程，沈卫强老师指导。',
    docPdf: '/docs/2026-harmonyos-award-notice.pdf',
    docPreview: '/images/awards/harmonyos-notice-p2.jpg',
    docPreviewCaption: '2026 年鸿蒙智联应用程序设计大赛结果公示（第 2 页：序号 1 潘元昊《鸿语知境》特等奖）'
  },
  {
    date: '2026.10.22',
    title: '第十九届“挑战杯”院赛 · 一等奖（晋级校赛）',
    rank: '科技发明制作类一等奖 · 成功晋级校赛',
    role: '单人独立研发（需求定义、编码实验、申报书与答辩）',
    projectSlug: 'frameshield',
    projectTitle: '《帧序智护》边缘视觉时效防错系统',
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 10 月 22 日红章公示；大一单人独立完成系统开发、验证实验与路演答辩，11 月底止步校复赛，详情页已归档完整单兵复盘。',
    docPdf: '/docs/2026-challenge-cup-award-notice.pdf',
    docPreview: '/images/awards/challenge-cup-p2.jpg',
    docPreviewCaption: '第十九届“挑战杯”院赛结果公示（附件 1：潘元昊《帧序智护》获一等奖并晋级校赛）'
  }
];

export const MILESTONES = [
  {
    period: '2026.12',
    title: '《天枢智控》获数智家电大赛特等奖（全场第一）',
    status: '特等奖（全场第一）',
    projectSlug: 'tianshu-appliance',
    detail:
      '12 月 18 日携全无线双 MCU 实车与 Mac 内嵌 3D 监测控制面板完成线下闭环路演，同日学院红章公示位列 27 支报名队伍第 1 名（特等奖 6 项之首）。'
  },
  {
    period: '2026.12',
    title: '《光盾感知》与《PersonaLab》边缘光学门控及多画像压测框架落成',
    status: '框架与单测完备',
    projectSlug: 'luxguard-3d',
    detail:
      '沉淀跨项目可复用的极端光照可靠性门控仿真基线（16/16 单测）与真实 VoC 多画像 UX 预压测 / PitchGate 答辩体检 CLI（17/17 单测）。'
  },
  {
    period: '2026.11 — 2026.12',
    title: '《青囊智巡 CareLens》完成华为云双路径部署、双端真机读屏与 ICT 初赛提交',
    status: '华为 ICT 创新赛初赛已交',
    projectSlug: 'carelens-ict',
    detail:
      '在华为云贵阳一跑通 50/50 评测与 SWR ARM64 容器双路径，完成 Android TalkBack 与 iPhone 13 旁白双端真机有声对照实测并正式提交初赛终包。'
  },
  {
    period: '2026.11',
    title: '《鸿语知境》获鸿蒙智联大赛特等奖（全场第一）',
    status: '特等奖（全场第一）',
    projectSlug: 'hongyu-zhijing',
    detail:
      '11 月 19 日在四训 603 独立完成评委现场实车真机闭环路演，11 月 20 日学院红章公示位列 30 支报名队伍第 1 名（特等奖 5 项之首）。'
  },
  {
    period: '2026.11',
    title: '《微匠智契 CraftPact AI》v5.0 封版与公网验证',
    status: '在线可体验',
    projectSlug: 'craftpact-ai',
    detail: '完成防篡改契约数据包、平滑签名与移动端长图适配，已通过桌面与窄屏浏览器实测并发布演示页。'
  },
  {
    period: '2026.10 — 2026.11',
    title: '《知行回路》全向智能车实车与控制 App 交付',
    status: '新生杯三等奖（36/176）· 双特等奖底座',
    projectSlug: 'zhixing-loop',
    detail:
      '单人主导完成 CH32V307 九大硬件模块集成与 1500+ 行源码交付；新生嵌入式赛 176 队排第 36 名并完成盲评复盘，同一实车底座连续支撑《鸿语知境》（1/30）与《天枢智控》（1/27）两项特等奖全场第一。'
  },
  {
    period: '2026.10',
    title: '《小车调试助手》与《Voice Input》开源发布',
    status: 'GitHub 已公开',
    projectSlug: 'car-debug-assistant',
    detail: '在 GitHub 开源教学实验小车排查工具与 Windows 本地离线语音输入工具（MIT 协议）。'
  },
  {
    period: '2026.10 — 2026.11',
    title: '《帧序智护》获挑战杯院赛一等奖（止步校复赛）',
    status: '院赛一等奖 · 止步校复赛',
    projectSlug: 'frameshield',
    detail:
      '针对视觉延迟造成的“看旧图撞墙”隐患，独立提出源帧时间戳绑定与 800ms 迟帧自动撤回保护机制；10 月 22 日院赛公示获一等奖，11 月底止步校复赛并在详情页归档完整单兵复盘。'
  }
];
