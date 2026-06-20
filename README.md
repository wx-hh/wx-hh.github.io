# 个人主页

> 数据可视化方向前端工程师的个人主页 | Next.js 14 + TypeScript + Three.js + Tailwind CSS

## ✨ 特性

- 🎨 **炫酷视觉**:Three.js 3D 粒子背景、ECharts 技能雷达图、玻璃拟态卡片
- 🚀 **现代化技术栈**:Next.js 14 App Router + TypeScript + Tailwind CSS
- ⚡ **高性能**:静态导出、代码分割、图片懒加载
- 📱 **响应式**:完美适配桌面、平板、手机
- 🌙 **主题切换**:支持暗色 / 亮色模式
- 🤖 **Vibe Coding 实践**:整个项目借助 AI 协作开发

## 🛠️ 技术栈

| 类别 | 技术 |
| --- | --- |
| 框架 | Next.js 14 (App Router) |
| 语言 | TypeScript |
| 样式 | Tailwind CSS |
| 动效 | Framer Motion |
| 3D | Three.js + React Three Fiber |
| 图表 | ECharts 5 |
| 图标 | Lucide React |
| 部署 | GitHub Pages (via GitHub Actions) |

## 📦 本地开发

### 环境要求

- Node.js >= 18
- npm / yarn / pnpm

### 启动步骤

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 浏览器打开 http://localhost:3000
```

### 构建静态文件

```bash
# 构建并导出静态文件到 ./out 目录
npm run build

# 本地预览构建产物
npx serve out
```

## 🚀 部署到 GitHub Pages

### 1. 创建 GitHub 仓库

仓库名必须为 `username.github.io`(`username` 替换为你的 GitHub 用户名)。

### 2. 推送代码

```bash
# 初始化 Git
git init
git add .
git commit -m "feat: 个人主页初始化"

# 关联远程仓库
git remote add origin https://github.com/username/username.github.io.git

# 推送到 main 分支
git branch -M main
git push -u origin main
```

### 3. 启用 GitHub Pages

进入仓库 **Settings → Pages**:
- **Source**: 选择 `GitHub Actions`

### 4. 等待部署

推送后会自动触发 GitHub Actions 工作流,通常 1-3 分钟完成部署。

部署成功后访问:`https://username.github.io`

## 📁 目录结构

```
personal-homepage/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── Navbar.tsx        # 导航栏
│   ├── Hero.tsx          # 首屏
│   ├── About.tsx         # 关于我
│   ├── SkillsRadar.tsx   # 技能雷达
│   ├── Timeline.tsx      # 工作经历
│   ├── Projects.tsx      # 项目展示
│   ├── VibeCoding.tsx    # Vibe Coding 专区
│   ├── Advantages.tsx    # 个人优势
│   ├── Contact.tsx       # 联系我
│   └── Background3D.tsx  # 3D 背景
├── data/
│   └── resume.ts         # 简历数据(统一管理)
├── lib/
│   └── utils.ts          # 工具函数
├── public/               # 静态资源
├── .github/workflows/    # GitHub Actions
│   └── deploy.yml        # 自动部署
├── next.config.js        # Next.js 配置
├── tailwind.config.ts    # Tailwind 配置
└── package.json
```

## 🎨 自定义内容

所有简历内容在 `data/resume.ts` 中集中管理,包括:
- 个人信息
- 数据统计
- 技能列表
- 雷达图数据
- 工作经历
- 项目经验
- 个人优势

修改后 `npm run build` 重新部署即可。

## 📝 License

MIT License

---

⭐ 如果这个项目对你有帮助,欢迎 Star!