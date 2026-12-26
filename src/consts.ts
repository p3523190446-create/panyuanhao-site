export const SITE_TITLE = '知行空间 · 潘元昊';
export const SITE_TAGLINE = '把想法，落在真实现场';
export const SITE_DESCRIPTION =
  '潘元昊（广东技术师范大学 2026 级智能科学与技术）的个人项目档案与成长轨迹，聚焦嵌入式硬件、边缘 AI 与工程交付闭环。';

export const AUTHOR = {
  name: '潘元昊',
  brand: '知行空间',
  school: '广东技术师范大学 · 2026 级智能科学与技术',
  location: '大湾区（广州 / 佛山）',
  direction: '智能硬件开发与现场落地方向（把原型真正装到现场跑通）',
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
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 12 月 18 日官方公示；与队员唐义雄、徐晟桉、伊尔夏提组队参赛，沈卫强老师指导，本人主导全无线硬件重构、本地多模态大模型核验闭环、跨端控制面与现场答辩。',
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
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 11 月 20 日官方公示；本人独立完成从系统设计、实车联调、设计报告到决赛路演全流程，沈卫强老师指导。',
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
    note: '广东技术师范大学集成电路与信息工程学院 2026 年 10 月 22 日官方公示；大一单人独立完成系统开发、验证实验与路演答辩，11 月底止步校复赛，详情页已归档完整复盘。',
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
      '12 月 18 日携全无线双 MCU 实车与 Mac 内嵌 3D 监测控制面板完成线下闭环路演，同日学院官方公示位列 27 支报名队伍第 1 名（特等奖 6 项之首）。'
  },
  {
    period: '2026.12',
    title: '《光盾感知》与《PersonaLab》辅助框架落成',
    status: '框架与基础验证完成',
    projectSlug: 'luxguard-3d',
    detail:
      '沉淀跨项目可复用的“防逆光看不清”视觉安全仿真方案，以及帮网页和答辩材料提前挑错的自动体检工具（均已通过基础自动化测试）。'
  },
  {
    period: '2026.11 — 2026.12',
    title: '《青囊智巡 CareLens》完成华为云部署、双端读屏实测与初赛提交',
    status: '华为 ICT 创新赛初赛已交',
    projectSlug: 'carelens-ict',
    detail:
      '完成华为云部署，并在自建模拟挂号对照页上用安卓、苹果两台真机开启系统朗读实测（队员代测，长辈/视障队列待补），已正式提交华为 ICT 创新赛初赛材料。'
  },
  {
    period: '2026.11 — 2026.12',
    title: '《微匠智契 CraftPact AI》v5.0 封版与 Qoder 赛事收官',
    status: '赛事收官 · 在线可体验',
    projectSlug: 'craftpact-ai',
    detail:
      '完成带校验摘要的契约数据包、平滑签名与移动端长图适配并发布公网可交互版本；12 月确认未入围全国 42 强（获参与奖），已在详情页归档完整产品复盘。'
  },
  {
    period: '2026.11',
    title: '《鸿语知境》获鸿蒙智联大赛特等奖（全场第一）',
    status: '特等奖（全场第一）',
    projectSlug: 'hongyu-zhijing',
    detail:
      '11 月 19 日在四训 603 独立完成评委现场实车真机联调路演（底盘动作以架空台架限幅脉冲验证），11 月 20 日学院官方公示位列 30 支报名队伍第 1 名（特等奖 5 项之首）。'
  },
  {
    period: '2026.10 — 2026.11',
    title: '《知行回路》全向智能车实车与控制 App 交付',
    status: '新生杯三等奖（36/176）· 双特等奖底座',
    projectSlug: 'zhixing-loop',
    detail:
      '单人主导完成 9 大硬件模块集成与控制 App 交付；新生嵌入式赛 176 队排第 36 名，同一实车底座连续支撑《鸿语知境》（1/30）与《天枢智控》（1/27）两项特等奖全场第一。'
  },
  {
    period: '2026.10 — 2026.11',
    title: '《帧序智护》获挑战杯院赛一等奖（止步校复赛）',
    status: '院赛一等奖 · 止步校复赛',
    projectSlug: 'frameshield',
    detail:
      '针对视觉延迟造成的“看旧图撞墙”隐患，独立提出源帧时间戳绑定与 800ms 迟帧自动撤回保护机制；10 月 22 日院赛公示获一等奖，11 月底止步校复赛并在详情页归档完整单兵复盘。'
  },
  {
    period: '2026.10',
    title: '《小车调试助手》开源发布',
    status: 'GitHub 已公开',
    projectSlug: 'car-debug-assistant',
    detail: '在 GitHub 开源教学实验小车排查工具，附 44 秒功能演示页（源码公开，可免费学习与修改）。'
  },
  {
    period: '2026.08（入学前）',
    title: '《Voice Input》Windows 离线语音输入工具开源',
    status: 'GitHub 已公开',
    projectSlug: 'voice-input-offline',
    detail: '入学前为自己编写并开源的本地离线语音输入小工具，全程不依赖云端转写。'
  }
];
