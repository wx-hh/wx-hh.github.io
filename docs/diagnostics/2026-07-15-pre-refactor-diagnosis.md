# 个人主页重构诊断报告

**日期**: 2026-07-15
**基线**: v2.0 重构已落地 (5 个 commit 完成 core/effects/sections 三层拆分 + Lenis + GSAP ScrollTrigger)
**目的**: 识别残留问题,为下一次重构提供清单与排序

---

## 0. TL;DR — 优先级矩阵

| 优先级 | 类别 | 工作量 | 影响 | 建议时机 |
|---|---|---|---|---|
| P0 | 数据/语义缺陷 (邮箱空、About 死代码) | 10 min | 影响简历真实可用性 | **本轮** |
| P1 | 抽 `SectionHeading` / `GlassCard` / `TechTag` | 1 h | 7+ 处复制粘贴 | **本轮** |
| P1 | 抽 `useScrollReveal` / `useGsapRegister` | 1 h | 33 处动效样板 | **本轮** |
| P2 | 数据下沉 (keywords/fakeTerminal/vibeStats/channels) | 30 min | section 与数据分离 | **本轮** |
| P2 | 修 TS 严格类型 (`[key: string]: any`、`as any`) | 30 min | 通过 strict 复检 | **本轮** |
| P3 | Hero 场景 useFrame 节流 + 离屏暂停 | 1 h | 性能预算 | 下一轮 |
| P3 | Section 序号 / 章节元数据集中 | 30 min | 可读性 | 下一轮 |
| P3 | `<dl>` 语义化 / a11y 补全 | 1 h | 可访问性 | 下一轮 |

---

## 1. 缺陷与"死代码"

### 1.1 About.tsx 死 import · P0
**位置**: `components/sections/About.tsx:3`
```ts
import { skills } from "@/data/resume";
```
**问题**: 该 import 在文件其余地方未使用,只是 `skills` 实际被 `Skills.tsx` 消费。
**修法**: 删除该行。

### 1.2 Contact 邮箱空字符串 · P0
**位置**: `data/resume.ts:18` + `components/sections/Contact.tsx:26-29`
```ts
email: "",  // 简历数据
// Contact 中:
value: personalInfo.email || "—",
href: personalInfo.email ? `mailto:${personalInfo.email}` : "#",
```
**问题**: 类型上是 `string`(实际空),运行时 `"" || "—"` 触发逻辑,但浏览 `mailto:#` 会跳到当前页。
**修法**: 二选一
- (a) 把 `email` 类型改成 `string | undefined`,运行时更显式
- (b) 真实邮箱填上(更优先 — 这是简历,得能联系)

### 1.3 VibeCoding GitHub 硬编码 · P1
**位置**: `components/sections/VibeCoding.tsx:106`
```tsx
href="https://github.com/wx-hh"  // 与 personalInfo.github 完全重复
```
**修法**: 改为 `href={personalInfo.github}`。

---

## 2. 重复代码 — 重点抽取对象

### 2.1 Section Heading(7 处)· P1
**重复位置**(都长这样,只差 number / title / 颜色):
```tsx
<div className="flex items-baseline gap-4 mb-16">
  <span className="font-mono text-amber-500 text-sm">0X</span>
  <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
    {title}
  </h2>
</div>
```
覆盖: About / Numbers / Skills / Timeline / Projects / Advantages / Contact (VibeCoding 用了 rose-500 变体)。

**抽取方案**: 新建 `components/core/SectionHeading.tsx`
```tsx
interface Props {
  number: string;          // "01"
  title: ReactNode;        // 支持纯文本 / TextReveal / 自定义色
  accent?: "amber" | "rose";
  margin?: "sm" | "md" | "lg";
  className?: string;
}
```

### 2.2 GlassCard(4 处)· P1
```tsx
className="relative glass rounded-{xl|2xl} p-{6|8} overflow-hidden ..."
```
覆盖: Numbers (Stats) / Timeline (ExperienceCard) / Projects / Advantages / VibeCoding 终端。

**抽取方案**: `components/core/GlassCard.tsx`,props: `padding / radius / hoverable / glow`。

### 2.3 TechTag(2 处)· P1
```tsx
className="px-2 py-0.5 text-xs font-mono rounded border border-ink-700 text-stone-400"
```
覆盖: Timeline.tsx:92, Projects.tsx:102。

**抽取方案**: `components/core/TechTag.tsx` 或 `Badge.tsx`(更通用)。

### 2.4 FadeUpView / ScrollReveal(29 处)· P1
最常见的样板:
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: i * 0.05 }}
>
```

**抽取方案 A** (轻量,推荐): `useScrollReveal(options)`
```tsx
export function useScrollReveal(opts?: {
  y?: number;
  delay?: number;
  duration?: number;
  stagger?: boolean;
  index?: number;       // 配合 stagger 自动算 delay
}) { return { initial, whileInView, viewport, transition } }
```
调用方:
```tsx
const reveal = useScrollReveal({ index: i });
<motion.div {...reveal} />
```

**抽取方案 B**(更彻底): 直接一个 `<Reveal index={i}>` 包装组件,把 motion.div + 行为封装掉。

### 2.5 GSAP ScrollTrigger 初始化(4 处)· P1
```ts
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
```
出现于: Numbers / Timeline / TextReveal / SectionDivider。

**抽取方案**: `lib/gsap.ts` 单例
```ts
"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
let registered = false;
export function ensureGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}
export { gsap, ScrollTrigger };
```
调用方只剩 `ensureGsap();`,无 if 守卫,无副作用语句。

### 2.6 GSAP ScrollTrigger useEffect 样板(3 处)· P1
Numbers / Timeline / SectionDivider 都长这样:
```tsx
useEffect(() => {
  if (!ref.current) return;
  const ctx = gsap.context(() => { ... }, ref);
  return () => ctx.revert();
}, [deps]);
```

**抽取方案**: `useGsapReveal(ref, factory, deps)`
```tsx
export function useGsapReveal<T extends Element>(
  ref: RefObject<T>,
  factory: (el: T) => gsap.core.Tween | gsap.core.Timeline,
  deps: DependencyList = []
) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => factory(ref.current!), ref);
    return () => ctx.revert();
  }, deps);
}
```

---

## 3. 数据下沉候选 · P2

| 当前位置 | 内容 | 建议落点 |
|---|---|---|
| `About.tsx:7-15` | `keywords` 数组 | `data/resume.ts` → `export const aboutKeywords` |
| `VibeCoding.tsx:6-19` | `fakeTerminal` + `vibeStats` | `data/resume.ts` → `export const vibeTerminal / vibeStats` |
| `Contact.tsx:8-30` | `channels` 模板 | `data/resume.ts` → `export const contactChannels` |
| 7 处 section | 硬编码序号 01-08 | `data/resume.ts` → `sections` 数组(同时存 id/number/title) |
| `Skills.tsx:6-8` | `marquee` 派生数组 | 已经在用,可保留 — 但建议改成 `export const marqueeSkills` 以避免每次重算 `new Set` |

抽取后 section 组件退化为"渲染层",只关心布局。

---

## 4. 类型强化 · P2

### 4.1 `Skill.category` 应该是 union type
**位置**: `types/resume.ts:25-28` + `data/resume.ts:36-47`
```ts
// 当前: 任意字符串
category: "前端框架" | "可视化" | "工程化" | "跨端" | "全栈" | "前沿"
```
**修法**:
```ts
export type SkillCategory =
  | "前端框架" | "可视化" | "工程化" | "跨端" | "全栈" | "前沿";
export interface Skill { ...; category: SkillCategory; }
```

### 4.2 `MagneticButtonProps` 的 `[key: string]: any`
**位置**: `components/core/MagneticButton.tsx:11`
```ts
interface MagneticButtonProps { ...; [key: string]: any; }
```
**修法**: 收紧到 `HTMLAttributes<HTMLAnchorElement> & HTMLAttributes<HTMLButtonElement>` 的交集,或拆成两个 props 类型(`AnchorProps` / `ButtonProps`)。

### 4.3 `TextReveal` 的 `// @ts-expect-error`
**位置**: `components/core/TextReveal.tsx:69-70`
```tsx
<Tag ref={ref as any} className={className} aria-label={text}>
```
**修法**: 用 `JSX.IntrinsicElements` 联合类型 + `ComponentPropsWithRef`,或用 generic 写法:
```tsx
type TextRevealTag = keyof JSX.IntrinsicElements;
export function TextReveal<T extends TextRevealTag = "span">(
  props: { as?: T } & { ... }
) { ... }
```

### 4.4 `Project.color` 是字符串拼接的 Tailwind 类
**位置**: `types/resume.ts:52` + `data/resume.ts:103+`
```ts
color: "from-amber-500 to-orange-600";  // 拼进 className
```
**风险**: `data/` 里的类 Tailwind 必须扫到才能保留(已修),但 IDE 跳转/补全会丢。
**修法**: 类型改为 `as const` 联合:
```ts
type GradientPreset =
  | "amber-orange" | "emerald-teal" | "rose-red" | "lime-emerald" | "rose-amber";
color: GradientPreset;
```
渲染时映射 `const GRADIENT_CLASS: Record<GradientPreset, string> = { ... }`。

---

## 5. 性能盲点 · P3

### 5.1 Hero 场景未做节流/离屏暂停
**位置**: `components/effects/HeroScene.tsx:21-33`
```tsx
useFrame((state) => { ... 60fps 持续 ... });
```
**问题**: spec §10 要求 30fps + 离屏暂停,当前未实现。
**修法**:
```tsx
const inView = useInView ? ref ? ...
useFrame((state, delta) => {
  if (!inViewRef.current) return;
  if (delta < 1/30) return;     // ~30fps
  ...
});
```

### 5.2 CustomCursor RAF 不停
**位置**: `components/core/CustomCursor.tsx:36-45,62-63`
```tsx
const animate = () => { ...; requestAnimationFrame(animate); };
const raf = requestAnimationFrame(animate);
```
**问题**: 即使鼠标没动,RAF 仍在每帧设置 transform,触发 style invalidation。
**修法**: 节流 + 静止检测
```tsx
let moved = false;
const onMove = () => { moved = true; };
const animate = () => {
  if (!moved) { rafId = requestAnimationFrame(animate); return; }
  // 平滑收敛后:
  if (Math.abs(mouseX - ringX) < 0.5 && Math.abs(mouseY - ringY) < 0.5) {
    moved = false;
  }
  rafId = requestAnimationFrame(animate);
};
```

### 5.3 SmoothScroll 的 useState 不必要
**位置**: `components/core/SmoothScroll.tsx:24,33,45`
```tsx
const [lenis, setLenis] = useState<Lenis | null>(null);
// ...
setLenis(instance);
// Provider value={{ lenis }}
```
**问题**: useState 会触发整树 re-render,但 lenis 不参与渲染,只参与副作用。
**修法**: 改 `useRef<Lenis | null>(null)`,context value 用 `{ getLenis: () => ref.current }`,或干脆不暴露 context(当前没人用 `useLenis`)。

### 5.4 Framer Motion 与 GSAP 共存成本
**位置**: 全部 `"use client"` 组件
两个动画库叠加,bundle 至少 +60KB(gzip)。
**取舍**: 多数"whileInView fade-up"用纯 CSS `@scroll-driven-animations` + Tailwind 即可,Framer 留给复杂交互(LayoutGroup / Drag)。

---

## 6. 可访问性盲点 · P3

### 6.1 InfoRow 应用 `<dl>/<dt>/<dd>`
**位置**: `components/sections/About.tsx:69-76`
当前是普通 `<div>`,语义应为定义列表。
```tsx
// 改为:
<dl className="space-y-4">
  {items.map((i) => (
    <div className="flex items-baseline gap-3 border-b border-ink-700/50 pb-3">
      <dt className="font-mono text-xs text-stone-500 w-16">{i.label}</dt>
      <dd className="text-stone-200">{i.value}</dd>
    </div>
  ))}
</dl>
```

### 6.2 MagneticButton `as="a"` 缺默认 rel
**位置**: `components/core/MagneticButton.tsx:46-57`
外部链接(磁吸了之后)若没传 `target="_blank"` 会让浏览器接管,但若传了又缺 `rel="noopener noreferrer"`。
**修法**: 在 `as === "a"` 分支根据 target 自动补 `rel`,或文档警告必传。

### 6.3 Hero ArrowDown 缺 `title`
**位置**: `components/sections/Hero.tsx:88-109`
```tsx
<motion.a href="#about" aria-label="向下滚动">  // 已有 aria-label ✓
```
这里其实 OK。补充:`arrow`图标本身可加 `<title>`(SVG)在 hover 时给 screen reader 提示目的 section。

### 6.4 Skills 跑马灯 `style jsx`
**位置**: `components/sections/Skills.tsx:39-48`
用了 `<style jsx>`,在 Next.js App Router 中需要 `styled-jsx` 配置。**检查**:当前是否真的生效?

### 6.5 Marquee 不支持 prefers-reduced-motion
**位置**: `components/sections/Skills.tsx:25-49`
跑马灯是无障碍雷区 — 自动滚动违反 `prefers-reduced-motion`。
**修法**:
```tsx
const reduced = useReducedMotion();
const anim = reduced ? "marquee 0s linear infinite" : "marquee 30s linear infinite";
```
(更彻底:reduced 时改成静态双列展示)

---

## 7. 数据/类型细微问题

### 7.1 `vibeStats` 与 `stats` 重复语义
**位置**: `data/resume.ts:28-33` vs `VibeCoding.tsx:15-19`
两套数字系统,可考虑合并到一个 `metricGroups: Record<string, Stat[]>`。

### 7.2 渐变色字符串到处飞
渐变 class(`from-amber-500 to-orange-600` 等)散落 8+ 处。
**修法**: 集中到 `lib/theme.ts`:
```ts
export const GRADIENT = {
  amberOrange: "from-amber-500 to-orange-600",
  emeraldTeal: "from-emerald-500 to-teal-600",
  roseRed: "from-rose-500 to-red-700",
  limeEmerald: "from-lime-500 to-emerald-700",
  amberRed: "from-amber-600 to-red-700",
  roseAmber: "from-rose-500 to-amber-600",
} as const;
```

### 7.3 `Project.gallery` 已声明未用
**位置**: `types/resume.ts:54`
```ts
gallery?: string[];   // 可选
```
但所有 Project 都没填,渲染时也没消费。要么删字段,要么真做 hover 画廊。

---

## 8. 推荐的"下一步重构"任务清单

按 P0 → P1 → P2 → P3 顺序,共约 4.5 小时工作量:

```
[P0] 修死代码
  - 删 About.tsx 未用 import
  - 真实填 email(或改类型为可选)
  - VibeCoding 用 personalInfo.github 替换硬编码

[P1] 抽 core 组件
  - 新建 components/core/SectionHeading.tsx + 7 处替换
  - 新建 components/core/GlassCard.tsx + 4 处替换
  - 新建 components/core/TechTag.tsx + 2 处替换
  - 新建 components/core/Reveal.tsx + 替换 whileInView 样板
  - 新建 lib/gsap.ts (ensureGsap 单例) + 4 处替换
  - 新建 lib/useGsapReveal.ts + 3 处替换

[P2] 数据下沉 + 类型强化
  - data/resume.ts: 加 aboutKeywords / vibeTerminal / vibeStats / contactChannels / sections
  - types/resume.ts: SkillCategory union + GradientPreset union
  - MagneticButton 收紧 props(去 [key:string]:any)
  - TextReveal 收紧 ref 类型

[P3] 性能 + a11y
  - HeroScene useFrame 30fps + IntersectionObserver 离屏暂停
  - CustomCursor 静止检测
  - SmoothScroll 改 useRef
  - About InfoRow 改 <dl>
  - Skills marquee 降级(reduced motion)
```

---

## 9. 不建议在本轮做的事(YAGNI)

- ❌ 全量替换 Framer Motion 为纯 CSS — 工程量大,收益小
- ❌ 引入 CMS / 后端 / MDX — spec 明确不做
- ❌ 加单元测试 — spec 明确不做
- ❌ 多语言 i18n — spec 明确不做
- ❌ 亮色模式 — spec 明确不做
- ❌ 项目横向滚动布局(plan §15 提到的 "横向 ScrollTrigger pin") — 与现有 `grid md:grid-cols-2` 改动面太大,等真有需要再评估

---

## 10. 验收标准(本轮重构完成时)

- [ ] `npm run build` 零 error 零 warning
- [ ] `npx tsc --noEmit` 零错误(允许 lint warning)
- [ ] 7 个 section header 全部走 `SectionHeading` 组件
- [ ] `grep "whileInView" components/sections` ≤ 3 处(其余走 Reveal)
- [ ] `grep "gsap.registerPlugin" components/` = 0 处(走 ensureGsap)
- [ ] `grep "from-amber-500 to-" components/` ≤ 3 处(走 GRADIENT 常量)
- [ ] Lighthouse Performance ≥ 85,Accessibility ≥ 95
- [ ] `prefers-reduced-motion: reduce` 下 Skills 跑马灯静止,Hero 装饰降级