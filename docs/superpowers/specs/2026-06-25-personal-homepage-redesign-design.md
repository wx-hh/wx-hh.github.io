# 个人主页重构设计 · 电影感滚动叙事

**日期**: 2026-06-25
**类型**: 视觉 / 交互重设计
**目标版本**: v2.0
**状态**: ✅ 已批准, 待实施

---

## 1. 目标

保留 Next.js 14 + TypeScript + Tailwind + 数据驱动结构, 对首页进行视觉与交互的全面重设计:

- 从"静态分区"升级为"电影感滚动叙事"
- 引入滚动驱动动画 + 文字微交互为主, 3D 仅作点缀
- 保持暖黑 + 暖橙调性, 在此基础上精修视觉语言
- 清理现有冗余组件 / 3D 文件, 收敛目录结构

## 2. 范围

### 范围内
- `app/` 入口与全局布局微调
- `components/` 全部重构(拆分 core / sections / effects 三层)
- `data/resume.ts` 数据结构演进
- 引入新依赖: gsap / @gsap/react / lenis / @react-three/postprocessing
- 性能 / 可访问性 / Reduced-motion 支持
- 删除冗余旧文件(被新结构中的对应组件取代):
  - `SkillsRadar.tsx` → 由 `sections/Skills.tsx` 取代
  - `Projects.tsx`(旧) → 由 `sections/Projects.tsx`(新) 取代
  - `GlobalProjects.tsx` → 删除, 内容并入 `sections/Projects.tsx`
  - `Hero3D.tsx` / `Earth3D.tsx` → 由 `effects/HeroScene.tsx` 统一取代
  - `Background3D.tsx`(原全局粒子) → 删除, 不再使用全局粒子背景
  - `components/backgrounds/SectionBackgrounds.tsx` → 删除

### 范围外
- 亮色 / 暗色主题切换(暂只做暗色)
- 国际化 i18n
- 路由扩展(保持单页)
- 后端 / CMS
- 单元测试覆盖(此为个人主页, 暂不加测试栈)

## 3. 技术栈

### 新增
| 库 | 版本 | 用途 |
|---|---|---|
| `gsap` | ^3.12 | 滚动时间线 |
| `@gsap/react` | ^2.1 | React 集成 |
| `lenis` | ^1.1 | 平滑滚动 |

### 移除
- 其它依赖保持不变(`@react-three/drei` 后续用到时再装, 不提前引入)

### 锁定
- 框架: Next.js 14 (App Router)
- 语言: TypeScript (strict)
- 样式: Tailwind CSS(自定义 ink/amber/rose/emerald 色板)
- 动效主轴: GSAP ScrollTrigger + Framer Motion
- 3D: Three.js + R3F(收敛到 1-2 个场景)
- 图表: ECharts 5(可选, 看新 Skills 区是否需要雷达图)
- 部署: GitHub Pages(workflow 不变)

## 4. 架构

### 目录结构(重构后)

```
personal-homepage/
├── app/
│   ├── layout.tsx              # 根布局(SmoothScroll 包裹)
│   ├── page.tsx                # 首页装配
│   └── globals.css             # 基础样式 + 排印
├── components/
│   ├── core/                   # 跨 section 通用
│   │   ├── SmoothScroll.tsx    # Lenis 包装 + 进度 context
│   │   ├── CustomCursor.tsx    # 自定义光标
│   │   ├── MagneticButton.tsx  # 磁性按钮
│   │   ├── TextReveal.tsx      # 拆字入场
│   │   ├── ScrollProgress.tsx  # 顶部进度条
│   │   └── SectionDivider.tsx  # 区块分隔(wire / wave / slash)
│   ├── sections/               # 各区块
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Numbers.tsx         # 原 stats
│   │   ├── Skills.tsx          # 合并原 SkillsRadar + SkillsSection
│   │   ├── Timeline.tsx
│   │   ├── Projects.tsx        # 新版, 横向 ScrollTrigger pin
│   │   ├── VibeCoding.tsx
│   │   ├── Advantages.tsx
│   │   ├── Contact.tsx
│   │   └── Loading.tsx         # 1.5s 入场帷幕
│   ├── effects/                # 装饰性 3D / Canvas
│   │   ├── HeroScene.tsx       # 替换原 Background3D, 仅 Hero 内
│   │   └── WireTransition.tsx  # 区块间线条动画
├── data/
│   └── resume.ts               # 数据源
├── types/
│   └── resume.ts               # 数据类型独立
├── lib/
│   └── utils.ts                # cn / formatNumber / 新增 splitText
├── public/                     # 静态资源
├── docs/superpowers/specs/     # 设计文档
├── next.config.js
├── tailwind.config.ts
└── package.json
```

### 关键约束

- `components/sections/` 下每个组件是默认导出的 React 组件
- `components/core/` 下组件是命名导出 + Props 类型导出
- `components/effects/` 下组件用 `'use client'` 标注
- `app/page.tsx` 仅作装配, 不含业务逻辑
- 所有动效 hook 调用必须在 `'use client'` 组件内

## 5. 区块叙事顺序

按视觉强度高低交替排列:

```
[Loading 帷幕]  →  强度 ★★★★★
↓
[01 Hero]       首屏·主舞台
[02 About]      我是谁
[03 Numbers]    数据冲击
[04 Skills]     能力图谱
[05 Timeline]   时间线
[06 Projects]   项目陈列
[07 Vibe]       重点高亮
[08 Advantages] 5 个优势
[09 Contact]    联系
↓
[Footer]
```

强度曲线: Loading ★ → About ★★ → Numbers ★★★★ → Skills ★★ → Timeline ★★★ → Projects ★★★★ → Vibe ★★★★★ → Advantages ★★ → Contact ★★★ → Footer ★

## 6. 设计语言

### 6.1 配色

```css
--ink-900     #0c0a09   主背景
--ink-800     #1c1917   卡片底
--ink-700     #292524   分割线
--amber-500   #f59e0b   主强调
--amber-400   #fbbf24   hover 提亮
--rose-500    #f43f5e   Vibe 强调
--emerald-500 #10b981   次强调
--stone-100   #fafaf9   主文字
--stone-400   #a8a29e   次文字
```

### 6.2 字体

```
Display  Bricolage Grotesque   标题、巨型字符
Body     Manrope              正文
Mono     JetBrains Mono       代码/标签
```

### 6.3 视觉规则

1. 不使用 emoji 当图标(emoji 留给 Advantages 卡片左上角大装饰)
2. 图标统一用 `lucide-react`, 描边 1.5px
3. 数字字体用 display 族, 单位用 mono 族小字
4. 所有 section 顶部留 1px 琥珀色高光线(滚动时横向绘出)
5. 横向走马灯用 ScrollTrigger pin + translateX, 不引入 carousel 库

## 7. 核心组件契约

```ts
// TextReveal — 拆字入场
type TextRevealProps = {
  text: string;
  by?: 'char' | 'word';  // 默认 char
  delay?: number;         // 秒
  className?: string;
};

// MagneticButton — 磁性按钮
type MagneticButtonProps = {
  strength?: number;      // 0-1, 默认 0.3
  as?: 'a' | 'button';
  href?: string;
  children: React.ReactNode;
};

// CustomCursor — 自定义光标
type CustomCursorProps = {
  hoverScale?: number;    // 默认 1.6
  blendMode?: 'normal' | 'difference';  // 默认 difference
};

// SmoothScroll — Lenis 包装
type SmoothScrollProps = {
  options?: {
    lerp?: number;        // 默认 0.1
    wheelMultiplier?: number; // 默认 1
  };
  children: React.ReactNode;
};

// SectionDivider — 区块分隔
type SectionDividerProps = {
  variant: 'wire' | 'wave' | 'slash';
};

// ScrollProgress — 顶部进度条
type ScrollProgressProps = {
  position?: 'top' | 'bottom';
  height?: number;        // px, 默认 2
};
```

### 区块组件统一签名

每个 section 组件:

```tsx
export default function SectionName() {
  return (
    <section id="section-id" className="relative ...">
      {/* 内容 */}
    </section>
  );
}
```

- `id` 与导航锚点严格对应(about / skills / timeline / projects / vibe / contact)
- 高度: Hero `min-h-screen`, About/Numbers `min-h-[80vh]`, 其他 `py-32`

## 8. 数据层

### 8.1 新增字段

```ts
// data/resume.ts
export const loaderQuotes: string[] = [
  "正在召唤粒子...",
  "数据可视化, 让数字说话",
  "Vibe Coding · AI 协作开发",
];

export const marqueeSkills: string[] = [
  // 与 skills 数组派生, 但顺序重新编排适合跑马灯
];
```

### 8.2 结构调整

```ts
// projects[] 增加:
interface Project {
  // ... 原字段
  gallery?: string[];   // hover 时展示的图(可选)
}

// experiences[] 增加:
interface Experience {
  // ... 原字段
  tech: string[];       // 与 project 对齐
}

// personalInfo 增加:
interface PersonalInfo {
  // ... 原字段
  status?: string;      // e.g. "在职, 考虑机会"
  availability?: string; // e.g. "可一周内到岗"
}
```

### 8.3 类型独立

- 类型定义搬到 `types/resume.ts`
- `data/resume.ts` 仅导出 const 值
- 组件 import 类型从 `types/resume`

## 9. 状态管理

- **跨 section 状态**: 滚动进度百分比(LenisContext 提供)
- **组件局部状态**: `useState` / `useRef`
- **不引入** Redux / Zustand / Jotai

## 10. 性能预算

| 指标 | 目标 |
|---|---|
| 首屏 LCP | < 2.0s |
| 主线程空闲 | > 60% |
| JS 总大小 (gzipped, 含 three) | < 500KB |

### Three.js 使用守则

- 顶点数 ≤ 5k, 材质用 basic / lambert / standard
- 不开启: postprocessing bloom / shadow / envMap(用 CSS 替代)
- `useFrame` 降到 30fps(替代默认 60)
- 离开视口时暂停(use `useFrame` 内部加 ref 守卫)

## 11. 可访问性

1. **Reduced-motion**: 检测 `prefers-reduced-motion`, 启用时全部 ScrollTrigger 改为入场即结束, 不滚动驱动
2. **光标降级**: 在 `(pointer: coarse)` 设备禁用自定义光标, 还原系统光标
3. **语义**: 所有 `motion.a` / `motion.button` 保留原生可访问语义
4. **对比度**: 主文字 vs 背景 ≥ 12:1, 次文字 ≥ 7:1
5. **跳过链接**: 顶部加 "跳到主内容" 隐藏链接

## 12. 备份策略

执行重构前必须完成:

```bash
git checkout -b backup/before-redesign
git push -u origin backup/before-redesign
```

或本地双保险(可选):

```bash
cp -r personal-homepage personal-homepage.bak.20260625
```

## 13. 验收标准

- [ ] 备份分支 `backup/before-redesign` 已创建并推送
- [ ] 所有原组件 / 数据 / 样式行为在新结构下能找到对应物
- [ ] `npm run build` 通过, 产出在 `./out`
- [ ] `npm run dev` 启动无控制台错误
- [ ] 首屏 LCP < 2.0s(Lighthouse)
- [ ] 桌面 1280×800 与移动 375×812 均正常滚动
- [ ] `prefers-reduced-motion: reduce` 下动画简化但仍可读
- [ ] 无 TypeScript `any` 显式使用(strict 模式不通过)
- [ ] 删除的所有文件确认不再被引用

## 14. 风险与缓解

| 风险 | 影响 | 缓解 |
|---|---|---|
| GSAP 体积较大 | JS 预算 | 仅在用到时 `import` 子模块, `gsap/ScrollTrigger` |
| Lenis 与原生滚动锚点冲突 | 导航跳转 | 监听 `hashchange` 手动滚动 |
| Three.js 性能问题 | LCP | Hero Scene 动态导入, 加 `useFrame` 节流 |
| ScrollTrigger 在快速滚动下抖动 | 体验 | `gsap.ticker.lagSmoothing(500)` |
| 旧组件引用残留 | 编译失败 | 删除前 grep 确认无引用 |

## 15. 不做(YAGNI)

- 亮色模式
- 多语言
- 路由 / 多页
- 后端 / CMS
- 单元测试 / E2E
- 分析 / 埋点
- PWA / Service Worker
- 评论 / 表单提交后端