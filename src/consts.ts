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
    period: '2026.11',
    title: '《青囊智巡 CareLens》本地审计与防 SSRF 闭环',
    status: '本地实测通过（未云部署）',
    projectSlug: 'carelens-ict',
    detail: '完成静态解析、渲染审计与回归测试（12→0）及安全拦截校验；当前冻结新模块，聚焦华为云端真机验证与真实用户落地反思。'
  },
  {
    period: '2026.10 — 2026.11',
    title: '《知行回路》全向智能车实车与控制 App 交付',
    status: '新生杯三等奖（36/176）· 底座复用',
    projectSlug: 'zhixing-loop',
    detail:
      '单人主导完成 CH32V307 九大硬件模块集成与 1500+ 行源码交付；新生嵌入式赛 176 队排第 36 名并完成盲评复盘，同一底座零改固件支撑《鸿语知境》获特等奖第 1 名。'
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
