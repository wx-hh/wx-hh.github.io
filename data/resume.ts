import type {
  PersonalInfo,
  Stat,
  Skill,
  RadarPoint,
  Experience,
  Project,
  Advantage,
} from "@/types/resume";

// 简历数据 - 所有内容统一在此管理
export const personalInfo: PersonalInfo = {
  name: "北城慌",
  title: "高级前端开发工程师",
  subtitle: "数据可视化方向 / Vibe Coding 实践者",
  location: "上海",
  email: "",
  phone: "176****3781",
  github: "https://github.com/wx-hh",
  blog: "https://juejin.cn/user/your-id",
  summary:
    "六年 Web 前端开发经验,专注数据可视化与大屏方向 3 年以上。主导过 3 个百万级数据可视化项目,深度掌握 ECharts 全家桶、echarts-gl、Three.js、Cesium 3D 开发。在前端工程化、性能优化、多端开发领域有完整项目经验。近半年积极实践 Vibe Coding 工作流,独立完成从产品设计到上线的完整 B 端产品。",
  avatar: "/avatar.svg",
  status: "在职 · 考虑新机会",
  availability: "可 1 个月内到岗",
};

export const stats: Stat[] = [
  { label: "工作经验", value: 6, suffix: "年", color: "from-amber-500 to-orange-600" },
  { label: "主导项目", value: 30, suffix: "+", color: "from-emerald-500 to-teal-600" },
  { label: "服务用户", value: 8000, suffix: "+", color: "from-rose-500 to-red-700" },
  { label: "代码提交", value: 12000, suffix: "+ 行", color: "from-lime-500 to-emerald-700" },
];

export const skills: Skill[] = [
  { name: "Vue 3 / Vue 2", level: 95, category: "前端框架" },
  { name: "React 18", level: 90, category: "前端框架" },
  { name: "TypeScript", level: 88, category: "前端框架" },
  { name: "ECharts / echarts-gl", level: 95, category: "可视化" },
  { name: "Three.js / Cesium", level: 85, category: "可视化" },
  { name: "Canvas / SVG", level: 88, category: "可视化" },
  { name: "Webpack / Vite", level: 90, category: "工程化" },
  { name: "性能优化", level: 88, category: "工程化" },
  { name: "Next.js / Nuxt", level: 85, category: "工程化" },
  { name: "微信小程序 / Uni-app", level: 88, category: "跨端" },
  { name: "Node.js", level: 75, category: "全栈" },
  { name: "AI 工程化 (Cursor/Claude)", level: 90, category: "前沿" },
];

export const radarData: RadarPoint[] = [
  { skill: "前端开发", value: 95 },
  { skill: "数据可视化", value: 95 },
  { skill: "3D 开发", value: 85 },
  { skill: "工程化", value: 90 },
  { skill: "性能优化", value: 88 },
  { skill: "产品设计", value: 80 },
  { skill: "AI 应用", value: 90 },
  { skill: "团队协作", value: 88 },
];

// 工作经历中的公司名称已做脱敏处理(保留品牌前缀与公司类型, 中间以 * 遮蔽)
export const experiences: Experience[] = [
  {
    company: "上海*****有限公司",
    role: "高级前端开发工程师",
    period: "2025.07 - 至今",
    description: "主导 Vibe Coding 独立项目研发,以 AI 辅助编程完成销售过程管理诊断系统从产品设计到上线部署全流程。",
    color: "from-amber-500 to-orange-600",
    tech: ["Next.js", "TypeScript", "Prisma", "Vercel AI SDK"],
  },
  {
    company: "用友******有限公司",
    role: "高级前端开发工程师",
    period: "2024.10 - 2025.05",
    description: "主导 Jeep 小程序 / APP 重构,负责运营活动功能开发与多端适配,持续维护至业务稳定。",
    color: "from-emerald-500 to-teal-600",
    tech: ["Uni-app", "Vue 2", "微信小程序"],
  },
  {
    company: "安吉******有限公司",
    role: "前端开发工程师",
    period: "2020.09 - 2024.10",
    description: "主导展厅大屏、HR 数据中心、管理层看板等多个数据可视化项目,负责从 PC、H5 到小程序多端开发,从初级成长为可视化方向主程。",
    color: "from-lime-500 to-emerald-700",
    tech: ["Vue 2", "ECharts", "React", "微信小程序"],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "驾驶舱管理系统",
    subtitle: "PC + H5 · 物流决策驾驶舱",
    period: "2024.10 - 2025.05",
    role: "前端主程(带 2 人小组)",
    tech: ["Vue 3", "Vite", "TypeScript", "ECharts 5", "echarts-gl", "Lottie", "Vant"],
    highlights: [
      "3D 全球港口地图,实时渲染 50+ 货轮轨迹,首屏 1.2s",
      "自研 Canvas 动效引擎,CPU 占用降低 60%",
      "支撑 12 角色 × 8 模块 = 96 种权限组合",
      "前端生成 Word 报告,文件体积减小 80%",
    ],
    color: "from-amber-500 to-orange-600",
    featured: true,
  },
  {
    id: 2,
    title: "展厅大屏",
    subtitle: "数据可视化大屏 · 接待客户 10000+ 人次",
    period: "2022.06 - 2024.09",
    role: "前端负责人",
    tech: ["Vue 2", "Vue Router", "ECharts", "axios", "高德地图"],
    highlights: [
      "中国地图 + 上海市地图,100+ 节点绘制",
      "高德聚合算法支持 5000+ 车辆实时渲染",
      "15 节点物流全流程动画",
      "6 种图层组合切换,适配 2K/4K",
    ],
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: 3,
    title: "HR 数据中心",
    subtitle: "内嵌企业微信 · 8000+ 员工管理",
    period: "2023.03 - 2024.05",
    role: "前端主程",
    tech: ["React 18", "Redux Toolkit", "Vant", "React Router", "ECharts"],
    highlights: [
      "主导 0 到 1 搭建,30+ 通用组件,复用率 75%",
      "触底分页 + 20+ 组合筛选",
      "5000+ 行表格虚拟滚动",
      "多 API 聚合 + 降级,可用性 99.9%",
    ],
    color: "from-rose-500 to-red-700",
  },
  {
    id: 4,
    title: "管理层看板",
    subtitle: "微信小程序 · 200+ 管理层使用",
    period: "2021.06 - 2022.08",
    role: "前端开发",
    tech: ["Vue 2", "Vue Router", "ECharts", "微信小程序"],
    highlights: [
      "ec-canvas 图表 + 15+ 组件封装",
      "keep-alive 缓存,二次进入提速 70%",
      "企业微信鉴权 + 数据脱敏",
    ],
    color: "from-lime-500 to-emerald-700",
  },
  {
    id: 5,
    title: "Jeep 小程序 / APP 重构",
    subtitle: "运营活动重构 · UV 提升 300%",
    period: "2024.10 - 2025.05",
    role: "前端开发",
    tech: ["Uni-app", "Vue 2", "Canvas", "微信小程序"],
    highlights: [
      "条件编译实现三端兼容,复用率 85%",
      "Canvas 抽奖活动 60fps 流畅",
      "解决 HarmonyOS Next 兼容性问题",
      "JSBridge 封装,调用成功率 100%",
    ],
    color: "from-amber-600 to-red-700",
  },
  {
    id: 6,
    title: "销售过程管理诊断系统",
    subtitle: "🤖 Vibe Coding 独立项目 · 2 个月从 0 到 1",
    period: "2025.07 - 至今",
    role: "独立开发者(产品 + 设计 + 全栈)",
    tech: ["Next.js 14", "TypeScript", "Tailwind", "Shadcn/UI", "Prisma", "Vercel AI SDK"],
    highlights: [
      "Vibe Coding 全流程,效率提升 5 倍",
      "6 大诊断维度 + AI 报告生成",
      "自研健康度评分模型,准确率 85%",
      "部署 Vercel,可用性 99.5%",
      "已开源 GitHub,Star 50+",
    ],
    color: "from-rose-500 to-amber-600",
    featured: true,
    isVibe: true,
  },
];

export const advantages: Advantage[] = [
  {
    icon: "🎯",
    title: "数据可视化深耕",
    desc: "主导 3 个百万级可视化项目,ECharts 自定义系列、3D 地图、Canvas 动效领域深度积累",
  },
  {
    icon: "🚀",
    title: "工程化能力",
    desc: "搭建 10+ 项目脚手架,最佳首屏优化案例 8s → 1s,熟悉性能优化全链路",
  },
  {
    icon: "🤖",
    title: "Vibe Coding 实践先锋",
    desc: "2 个月从 0 到 1 上线完整产品,擅长 AI 编程工具协作与产品双视角",
  },
  {
    icon: "📚",
    title: "技术影响力",
    desc: "内部分享 15+ 次,掘金/CSDN 技术文章累计阅读 5w+",
  },
  {
    icon: "🤝",
    title: "跨团队协作",
    desc: "与产品、设计、后端、UED 高效协作,具备带新人经验",
  },
];

export const loaderQuotes: string[] = [
  "正在召唤粒子...",
  "数据可视化 · 让数字说话",
  "Vibe Coding · AI 协作开发",
  "Six years. One story.",
];
