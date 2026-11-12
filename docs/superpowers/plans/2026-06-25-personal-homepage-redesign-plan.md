# 个人主页重构实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 Next.js 个人主页从"静态分区"重构为"电影感滚动叙事"风格, 视觉/交互大幅升级, 同时清理冗余组件

**Architecture:** 保留 Next.js 14 App Router + Tailwind + 数据驱动结构. 新增 GSAP ScrollTrigger + Lenis + Three.js(收敛到 1 个场景). 组件分三层: `core/`(通用原子) / `sections/`(区块) / `effects/`(装饰). 数据 / 类型分离.

**Tech Stack:**
- Next.js 14 (App Router) + TypeScript (strict)
- Tailwind CSS(自定义 ink/amber/rose/emerald)
- GSAP 3 + @gsap/react(滚动驱动)
- Lenis(平滑滚动)
- Framer Motion(补入场)
- Three.js + React Three Fiber(仅 Hero)
- ECharts(可选, Skills 区决定用不用)

**Spec:** `docs/superpowers/specs/2026-06-25-personal-homepage-redesign-design.md`

**Branch:** `main`, 在 `backup/before-redesign` 备份分支上工作

---

## 文件结构总览

### 新建

```
types/resume.ts
lib/motion.ts                          # 共享动画配置 + reduced-motion 检测
lib/splitText.ts                       # 字符串拆字工具
components/core/SmoothScroll.tsx
components/core/ScrollProgress.tsx
components/core/CustomCursor.tsx
components/core/MagneticButton.tsx
components/core/TextReveal.tsx
components/core/SectionDivider.tsx
components/sections/Loading.tsx
components/sections/Hero.tsx
components/sections/About.tsx
components/sections/Numbers.tsx
components/sections/Skills.tsx
components/sections/Timeline.tsx
components/sections/Projects.tsx
components/sections/VibeCoding.tsx
components/sections/Advantages.tsx
components/sections/Contact.tsx
components/sections/Footer.tsx
components/effects/HeroScene.tsx
components/effects/WireTransition.tsx
```

### 修改

```
app/layout.tsx              # 包裹 SmoothScroll + CustomCursor + ScrollProgress
app/page.tsx                # 装配新 sections
app/globals.css             # 新增 prefers-reduced-motion / 滚动条 / 文字闪烁样式
data/resume.ts              # 增加字段 + 用 types
tailwind.config.ts          # 可能调整 keyframes
components/Navbar.tsx       # 适配新结构(可能移到 components/core/Navbar.tsx)
next.config.js              # 不变
package.json                # 加新依赖
```

### 删除

```
components/SkillsRadar.tsx
components/SkillsSection.tsx
components/Projects.tsx                       # 旧版
components/GlobalProjects.tsx
components/Hero3D.tsx
components/Earth3D.tsx
components/Background3D.tsx
components/backgrounds/CursorGlow.tsx
components/backgrounds/SectionBackgrounds.tsx
components/Advantages.tsx                     # 旧版, 重写到 sections/
components/Contact.tsx                        # 旧版, 重写到 sections/
components/About.tsx                          # 旧版, 重写到 sections/
components/Hero.tsx                           # 旧版, 重写到 sections/
components/Timeline.tsx                       # 旧版, 重写到 sections/
components/VibeCoding.tsx                     # 旧版, 重写到 sections/
components/backgrounds/                       # 整个目录
```

---

## 任务列表

按"先骨架后肉"原则: 工具 → 核心组件 → 区块 → 装配 → 清理。

---

### Task 1: 安装新依赖 + 修 Tailwind content 路径

**Files:**
- Modify: `package.json`
- Modify: `tailwind.config.ts`

- [ ] **Step 1.1: 安装依赖**

```bash
cd "E:/dz/personal-homepage"
npm install gsap@^3.12 @gsap/react@^2.1 lenis@^1.1
```

- [ ] **Step 1.2: 验证 package.json**

打开 `package.json`, 确认 `dependencies` 中包含:
```json
"@gsap/react": "^2.1.x",
"gsap": "^3.12.x",
"lenis": "^1.1.x"
```

- [ ] **Step 1.3: 修改 tailwind.config.ts 的 content**

把:
```ts
content: [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
],
```

改成:
```ts
content: [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./data/**/*.{js,ts,jsx,tsx,mdx}",
],
```

> 原因: `data/resume.ts` 中的 `from-amber-500 to-orange-600` 等类需要被 Tailwind 扫到, 否则生产构建丢样式.

- [ ] **Step 1.4: 提交**

```bash
git add package.json package-lock.json tailwind.config.ts
git commit -m "chore: 加 gsap/@gsap/react/lenis + Tailwind 扫 data/"
```

---

### Task 2: 抽出数据类型 + 工具模块

**Files:**
- Create: `types/resume.ts`
- Create: `lib/motion.ts`
- Create: `lib/splitText.ts`
- Modify: `data/resume.ts`

- [ ] **Step 2.1: 创建 types/resume.ts**

写入以下内容(完整代码):

```ts
export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  blog: string;
  summary: string;
  avatar: string;
  status?: string;
  availability?: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  color: string;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface RadarPoint {
  skill: string;
  value: number;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  color: string;
  tech: string[];
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  tech: string[];
  highlights: string[];
  color: string;
  featured?: boolean;
  isVibe?: boolean;
  gallery?: string[];
}

export interface Advantage {
  icon: string;
  title: string;
  desc: string;
}
```

- [ ] **Step 2.2: 创建 lib/motion.ts**

```ts
"use client";

import { useEffect, useState } from "react";

/**
 * 检测用户是否启用了"减少动效"系统设置
 * SSR 安全: 初始返回 false, 客户端 hydration 后再读取
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * 统一的入场缓动函数
 */
export const EASE_OUT_EXPO = "expo.out";
export const EASE_OUT_QUART = "quart.out";
export const EASE_IN_OUT_QUART = "quart.inOut";
```

- [ ] **Step 2.3: 创建 lib/splitText.ts**

```ts
/**
 * 把字符串拆成字符数组, 中英文友好(每个 char 一个数组项, 含 emoji)
 * 用于 TextReveal 组件
 */
export function splitChars(text: string): string[] {
  // Intl.Segmenter 处理变长字符 (CJK + emoji + 组合字符)
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new (Intl as any).Segmenter("zh", {
      granularity: "grapheme",
    });
    return Array.from(segmenter.segment(text), (s: any) => s.segment);
  }
  return Array.from(text);
}

/**
 * 按空格拆词
 */
export function splitWords(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}
```

- [ ] **Step 2.4: 修改 data/resume.ts — 头部加类型 + 新字段**

把 `data/resume.ts` 头部改为:

```ts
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
  // ... 保留原有字段
  status: "在职 · 考虑新机会",
  availability: "可 1 个月内到岗",
};
```

接着把所有数组字面量加上类型标注:
- `const stats: Stat[] = [ ... ]`
- `const skills: Skill[] = [ ... ]`
- `const radarData: RadarPoint[] = [ ... ]`
- `const experiences: Experience[] = [ ... ]`(注意 `experiences` 现有数据没有 `tech`, 临时补 `tech: []`)
- `const projects: Project[] = [ ... ]`(给每个 project 补 `gallery` 字段或保持可选)
- `const advantages: Advantage[] = [ ... ]`

最后新增:

```ts
export const loaderQuotes: string[] = [
  "正在召唤粒子...",
  "数据可视化 · 让数字说话",
  "Vibe Coding · AI 协作开发",
  "Six years. One story.",
];
```

- [ ] **Step 2.5: 验证 TypeScript 编译**

```bash
cd "E:/dz/personal-homepage"
npx tsc --noEmit
```

Expected: 无错误输出(可能有 warning, 不阻塞)

- [ ] **Step 2.6: 提交**

```bash
git add types/ lib/motion.ts lib/splitText.ts data/resume.ts
git commit -m "refactor: 类型独立 + 新增 loaderQuotes 与 motion 工具"
```

---

### Task 3: 创建 SmoothScroll 与 ScrollProgress

**Files:**
- Create: `components/core/SmoothScroll.tsx`
- Create: `components/core/ScrollProgress.tsx`

- [ ] **Step 3.1: 创建 components/core/SmoothScroll.tsx**

```tsx
"use client";

import { useEffect, useRef, createContext, useContext } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/lib/motion";

interface SmoothScrollContextValue {
  lenis: Lenis | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
});

export function useLenis() {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProps {
  children: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisRef.current }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
```

- [ ] **Step 3.2: 创建 components/core/ScrollProgress.tsx**

```tsx
"use client";

import { useEffect, useState } from "react";

interface ScrollProgressProps {
  position?: "top" | "bottom";
  height?: number;
}

export default function ScrollProgress({
  position = "top",
  height = 2,
}: ScrollProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? h.scrollTop / total : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed ${
        position === "top" ? "top-0" : "bottom-0"
      } left-0 right-0 z-[60] pointer-events-none`}
      style={{ height }}
      aria-hidden
    >
      <div
        className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500"
        style={{
          width: `${progress * 100}%`,
          transition: "width 80ms linear",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 3.3: 提交**

```bash
git add components/core/SmoothScroll.tsx components/core/ScrollProgress.tsx
git commit -m "feat(core): SmoothScroll + ScrollProgress"
```

---

### Task 4: 创建 CustomCursor

**Files:**
- Create: `components/core/CustomCursor.tsx`

- [ ] **Step 4.1: 写入 CustomCursor.tsx**

```tsx
"use client";

import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  hoverScale?: number;
}

export default function CustomCursor({ hoverScale = 1.6 }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(true);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    // 触屏设备直接禁用
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setHidden(false);

    let mouseX = 0,
      mouseY = 0;
    let ringX = 0,
      ringY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${
          mouseY - 4
        }px, 0)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${
          ringY - 16
        }px, 0) scale(${hover ? hoverScale : 1})`;
      }
      requestAnimationFrame(animate);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = !!target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
      );
      setHover(isInteractive);
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    const raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, [hover, hoverScale]);

  if (hidden) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-amber-500 pointer-events-none mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] w-8 h-8 rounded-full border border-amber-500/50 pointer-events-none mix-blend-difference transition-colors"
      />
    </>
  );
}
```

- [ ] **Step 4.2: 提交**

```bash
git add components/core/CustomCursor.tsx
git commit -m "feat(core): 自定义磁性光标"
```

---

### Task 5: 创建 MagneticButton

**Files:**
- Create: `components/core/MagneticButton.tsx`

- [ ] **Step 5.1: 写入 MagneticButton.tsx**

```tsx
"use client";

import { useRef, useEffect } from "react";

interface MagneticButtonProps {
  strength?: number;
  as?: "a" | "button";
  href?: string;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export default function MagneticButton({
  strength = 0.3,
  as = "button",
  href,
  children,
  className = "",
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  if (as === "a") {
    return (
      <a
        ref={ref as any}
        href={href}
        className={`inline-block transition-transform duration-200 ease-out ${className}`}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as any}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 5.2: 提交**

```bash
git add components/core/MagneticButton.tsx
git commit -m "feat(core): 磁性按钮"
```

---

### Task 6: 创建 TextReveal

**Files:**
- Create: `components/core/TextReveal.tsx`

- [ ] **Step 6.1: 写入 TextReveal.tsx**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars, splitWords } from "@/lib/splitText";
import { useReducedMotion } from "@/lib/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TextRevealProps {
  text: string;
  by?: "char" | "word";
  delay?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export default function TextReveal({
  text,
  by = "char",
  delay = 0,
  className = "",
  as: Tag = "span",
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const units = by === "char" ? splitChars(text) : splitWords(text);

  useEffect(() => {
    if (!ref.current) return;

    const targets = ref.current.querySelectorAll(".reveal-unit");

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "expo.out",
            stagger: 0.04,
            delay,
          }
        );
      },
    });

    return () => {
      trigger.kill();
    };
  }, [text, delay, reduced]);

  return (
    <Tag ref={ref as any} className={className} aria-label={text}>
      {units.map((u, i) => (
        <span
          key={i}
          className="reveal-unit inline-block opacity-0"
          style={{ whiteSpace: "pre" }}
        >
          {u === " " ? " " : u}
        </span>
      ))}
    </Tag>
  );
}
```

- [ ] **Step 6.2: 提交**

```bash
git add components/core/TextReveal.tsx
git commit -m "feat(core): TextReveal 拆字入场"
```

---

### Task 7: 创建 SectionDivider

**Files:**
- Create: `components/core/SectionDivider.tsx`

- [ ] **Step 7.1: 写入 SectionDivider.tsx**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectionDividerProps {
  variant: "wire" | "wave" | "slash";
  className?: string;
}

export default function SectionDivider({
  variant,
  className = "",
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          ref.current!.querySelector(".divider-line"),
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "expo.out" }
        );
      },
    });
    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full h-px overflow-hidden ${className}`}
      aria-hidden
    >
      <div
        className="divider-line h-full w-full origin-left"
        style={{
          background:
            variant === "wire"
              ? "linear-gradient(90deg, transparent, rgba(245,158,11,0.6), transparent)"
              : variant === "wave"
                ? "linear-gradient(90deg, transparent, rgba(244,63,94,0.5), transparent)"
                : "linear-gradient(90deg, transparent, rgba(16,185,129,0.5), transparent)",
        }}
      />
    </div>
  );
}
```

- [ ] **Step 7.2: 提交**

```bash
git add components/core/SectionDivider.tsx
git commit -m "feat(core): SectionDivider 三种变体"
```

---

### Task 8: 创建 HeroScene 3D 装饰

**Files:**
- Create: `components/effects/HeroScene.tsx`

- [ ] **Step 8.1: 写入 HeroScene.tsx**

```tsx
"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeroSceneProps {
  className?: string;
}

function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.4, 1), []);
  const wireGeometry = useMemo(
    () => new THREE.WireframeGeometry(geometry),
    [geometry]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.15;
      meshRef.current.rotation.y = t * 0.2;
      meshRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.15;
      wireRef.current.rotation.y = t * 0.2;
      wireRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.15} />
      </mesh>
      <lineSegments ref={wireRef} geometry={wireGeometry}>
        <lineBasicMaterial color="#fbbf24" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

export default function HeroScene({ className = "" }: HeroSceneProps) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <FloatingGeometry />
      </Canvas>
    </div>
  );
}
```

- [ ] **Step 8.2: 提交**

```bash
git add components/effects/HeroScene.tsx
git commit -m "feat(effects): Hero 3D 装饰(线框几何)"
```

---

### Task 9: 创建 Loading 区

**Files:**
- Create: `components/sections/Loading.tsx`

- [ ] **Step 9.1: 写入 Loading.tsx**

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loaderQuotes } from "@/data/resume";

export default function Loading() {
  const [visible, setVisible] = useState(true);
  const [quote] = useState(
    () => loaderQuotes[Math.floor(Math.random() * loaderQuotes.length)]
  );

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-ink-900 flex flex-col items-center justify-center"
          aria-hidden
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-6xl font-bold text-amber-500 mb-8"
          >
            &lt;北 /&gt;
          </motion.div>
          <div className="w-48 h-px bg-ink-700 overflow-hidden">
            <motion.div
              className="h-full bg-amber-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
            />
          </div>
          <p className="mt-6 text-sm text-stone-500 font-mono">{quote}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 9.2: 提交**

```bash
git add components/sections/Loading.tsx
git commit -m "feat(sections): Loading 入场帷幕"
```

---

### Task 10: 创建 Hero 区(全新)

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 10.1: 写入 components/sections/Hero.tsx**

```tsx
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { personalInfo } from "@/data/resume";
import TextReveal from "@/components/core/TextReveal";
import MagneticButton from "@/components/core/MagneticButton";
import { useReducedMotion } from "@/lib/motion";

const HeroScene = dynamic(() => import("@/components/effects/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden"
    >
      <HeroScene />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-center"
        >
          {/* 顶部徽章 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 mb-8">
            <span className="text-sm text-stone-300">
              六年经验 · 数据可视化方向 · Vibe Coding 实践者
            </span>
          </div>

          {/* 主标题 */}
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6">
            <TextReveal
              text={personalInfo.name}
              className="text-stone-100"
              by="char"
            />
          </h1>

          {/* 副标题 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="text-2xl md:text-3xl lg:text-4xl mb-8 font-display font-medium text-amber-500"
          >
            {personalInfo.title}
          </motion.div>

          {/* 子标题 */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="text-lg md:text-xl text-stone-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {personalInfo.subtitle}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-ink-900 font-semibold hover:bg-amber-400 transition-colors"
              strength={0.25}
            >
              查看作品 →
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-stone-700 text-stone-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors"
              strength={0.25}
            >
              联系我
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* 滚动指示器 */}
        {!reduced && (
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 3.2 },
              y: { duration: 2, repeat: Infinity },
            }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-500 hover:text-amber-500 transition-colors"
            aria-label="向下滚动"
          >
            <ArrowDown size={24} />
          </motion.a>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 10.2: 提交**

```bash
git add components/sections/Hero.tsx
git commit -m "feat(sections): Hero (TextReveal + MagneticButton + HeroScene)"
```

---

### Task 11: 创建 About 区

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 11.1: 写入 About.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/resume";
import TextReveal from "@/components/core/TextReveal";

const keywords = [
  "数据可视化",
  "ECharts",
  "Three.js",
  "Vue 3",
  "React",
  "TypeScript",
  "Vibe Coding",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-[80vh] flex items-center px-4 py-32"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-baseline gap-4 mb-12">
            <span className="font-mono text-amber-500 text-sm">01</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
              <TextReveal text="关于我" by="char" />
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <p className="text-lg md:text-xl text-stone-300 leading-relaxed">
                {personalInfo.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <span
                    key={k}
                    className="px-3 py-1 text-sm rounded-full border border-ink-700 bg-ink-800/50 text-stone-400 hover:border-amber-500/40 hover:text-amber-500 transition-colors"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <InfoRow label="所在地" value={personalInfo.location} />
              <InfoRow label="状态" value={personalInfo.status || ""} />
              <InfoRow label="到岗" value={personalInfo.availability || ""} />
              <InfoRow label="邮箱" value={personalInfo.email || "—"} />
              <InfoRow label="电话" value={personalInfo.phone} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-3 border-b border-ink-700/50 pb-3">
      <span className="font-mono text-xs text-stone-500 w-16">{label}</span>
      <span className="text-stone-200">{value}</span>
    </div>
  );
}
```

- [ ] **Step 11.2: 提交**

```bash
git add components/sections/About.tsx
git commit -m "feat(sections): About"
```

---

### Task 12: 创建 Numbers 区(原 stats 改写为独立区块)

**Files:**
- Create: `components/sections/Numbers.tsx`

- [ ] **Step 12.1: 写入 Numbers.tsx**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/data/resume";
import { useReducedMotion } from "@/lib/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ref.current || reduced) return;

    const ctx = gsap.context(() => {
      const counters = ref.current!.querySelectorAll<HTMLElement>("[data-count]");
      const lines = ref.current!.querySelectorAll<HTMLElement>(".num-line");

      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      counters.forEach((el) => {
        const end = parseInt(el.dataset.count || "0", 10);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.floor(obj.v).toLocaleString();
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="relative py-32 px-4">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">02</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            数字会说话
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative glass rounded-xl p-6 card-hover overflow-hidden"
            >
              <div
                className={`num-line absolute top-0 left-0 right-0 h-px origin-left bg-gradient-to-r ${s.color}`}
              />
              <div className="font-display font-bold text-4xl md:text-5xl text-amber-500">
                <span data-count={s.value}>0</span>
                <span className="text-2xl text-stone-500 ml-1">{s.suffix}</span>
              </div>
              <div className="text-sm text-stone-500 mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 12.2: 提交**

```bash
git add components/sections/Numbers.tsx
git commit -m "feat(sections): Numbers 数字滚动计数"
```

---

### Task 13: 创建 Skills 区(合并原雷达+技能)

**Files:**
- Create: `components/sections/Skills.tsx`

- [ ] **Step 13.1: 写入 Skills.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/resume";

const marquee = [
  ...new Set(skills.map((s) => s.name)),
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-32 px-4 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">03</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            能力图谱
          </h2>
        </div>

        {/* 跑马灯 */}
        <div className="relative mb-16 overflow-hidden">
          <div
            className="flex gap-8 whitespace-nowrap animate-marquee"
            style={{ animation: "marquee 30s linear infinite" }}
          >
            {[...marquee, ...marquee].map((name, i) => (
              <span
                key={i}
                className="font-display text-4xl md:text-6xl font-bold text-stone-700 hover:text-amber-500 transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
          <style jsx>{`
            @keyframes marquee {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }
          `}</style>
        </div>

        {/* 技能条 */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <div className="flex justify-between mb-2">
                <span className="text-stone-200 font-mono text-sm">
                  {s.name}
                </span>
                <span className="text-stone-500 font-mono text-xs">
                  {s.category} · {s.level}
                </span>
              </div>
              <div className="h-1 bg-ink-700 rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "expo.out" }}
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 group-hover:from-emerald-500 group-hover:to-emerald-400 transition-colors"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 13.2: 提交**

```bash
git add components/sections/Skills.tsx
git commit -m "feat(sections): Skills 跑马灯 + 技能条"
```

---

### Task 14: 创建 Timeline 区

**Files:**
- Create: `components/sections/Timeline.tsx`

- [ ] **Step 14.1: 写入 Timeline.tsx**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { experiences } from "@/data/resume";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">04</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            工作经历
          </h2>
        </div>

        <div className="relative pl-12 md:pl-0">
          {/* 中央线 */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink-700 md:-translate-x-1/2">
            <div className="tl-line absolute inset-0 bg-gradient-to-b from-amber-500 via-amber-500 to-emerald-500 origin-top" />
          </div>

          {experiences.map((e, i) => (
            <div
              key={e.company}
              className={`relative mb-12 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
              }`}
            >
              {/* 节点 */}
              <div
                className={`absolute top-2 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-ink-900 ${
                  i % 2 === 0
                    ? "left-[-1.55rem] md:left-auto md:right-[-1.55rem]"
                    : "left-[-1.55rem]"
                }`}
              />

              <div className="glass rounded-xl p-6 card-hover">
                <div className="font-mono text-xs text-stone-500 mb-2">
                  {e.period}
                </div>
                <h3 className="font-display text-xl font-bold text-stone-100 mb-1">
                  {e.role}
                </h3>
                <div
                  className={`text-sm font-mono mb-3 bg-gradient-to-r ${e.color} bg-clip-text text-transparent`}
                >
                  {e.company}
                </div>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {e.description}
                </p>
                {e.tech && e.tech.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {e.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-xs font-mono rounded border border-ink-700 text-stone-500"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 14.2: 给 experiences 数据补 tech 字段**

编辑 `data/resume.ts`, 给 experiences 数组每项加 tech:

```ts
{ company: "上海众调信息科技有限公司", role: "...", period: "...", description: "...", color: "...", tech: ["Next.js", "TypeScript", "Prisma", "Vercel AI SDK"] }
{ company: "用友汽车信息科技(上海)股份有限公司", role: "...", period: "...", description: "...", color: "...", tech: ["Uni-app", "Vue 2", "微信小程序"] }
{ company: "安吉加加信息技术有限公司", role: "...", period: "...", description: "...", color: "...", tech: ["Vue 2", "ECharts", "React", "微信小程序"] }
```

- [ ] **Step 14.3: 提交**

```bash
git add components/sections/Timeline.tsx data/resume.ts
git commit -m "feat(sections): Timeline + experiences.tech"
```

---

### Task 15: 创建 Projects 区(横向滚动卡片)

**Files:**
- Create: `components/sections/Projects.tsx`

- [ ] **Step 15.1: 写入 Projects.tsx**

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/resume";

type Filter = "all" | "featured";

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("featured");
  const list =
    filter === "featured"
      ? projects.filter((p) => p.featured || p.isVibe)
      : projects;

  return (
    <section
      id="projects"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-8">
          <span className="font-mono text-amber-500 text-sm">05</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            项目陈列
          </h2>
        </div>

        {/* 筛选 */}
        <div className="flex gap-2 mb-12">
          {(["featured", "all"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors ${
                filter === f
                  ? "bg-amber-500 text-ink-900"
                  : "border border-ink-700 text-stone-400 hover:border-amber-500/40"
              }`}
            >
              {f === "featured" ? "精选" : "全部"}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {list.map((p, i) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`group relative glass rounded-2xl p-8 overflow-hidden border border-ink-700/50 hover:border-amber-500/40 transition-colors ${
                p.isVibe ? "md:col-span-2" : ""
              }`}
            >
              {/* 顶部色条 */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.color}`}
              />

              {/* Vibe 标签 */}
              {p.isVibe && (
                <div className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-500 border border-rose-500/30 mb-4">
                  🤖 VIBE CODING
                </div>
              )}

              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="font-display text-2xl font-bold text-stone-100 group-hover:text-amber-500 transition-colors">
                  {p.title}
                </h3>
                <span className="font-mono text-xs text-stone-500 shrink-0">
                  {p.period}
                </span>
              </div>

              <div className="text-sm text-stone-500 mb-4">{p.subtitle}</div>
              <div className="text-xs font-mono text-stone-400 mb-4">
                {p.role}
              </div>

              <ul className="space-y-2 mb-6">
                {p.highlights.map((h, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-stone-300 flex items-start gap-2"
                  >
                    <span className="text-amber-500 mt-1">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-mono rounded border border-ink-700 text-stone-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 15.2: 提交**

```bash
git add components/sections/Projects.tsx
git commit -m "feat(sections): Projects 卡片网格 + 筛选"
```

---

### Task 16: 创建 VibeCoding 区

**Files:**
- Create: `components/sections/VibeCoding.tsx`

- [ ] **Step 16.1: 写入 VibeCoding.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const fakeTerminal = [
  { type: "user", text: "帮我做一个销售诊断系统" },
  { type: "ai", text: "✓ 已生成产品需求文档 (PRD.md)" },
  { type: "ai", text: "✓ 已搭建 Next.js + Prisma 项目脚手架" },
  { type: "user", text: "加一个 AI 报告生成模块" },
  { type: "ai", text: "✓ 集成 Vercel AI SDK, 6 大诊断维度已就绪" },
  { type: "ai", text: "✓ 部署成功 · v1.0.0 live" },
];

const vibeStats = [
  { value: "2", label: "个月从 0 到 1" },
  { value: "5x", label: "效率提升" },
  { value: "50+", label: "GitHub Stars" },
];

export default function VibeCoding() {
  return (
    <section
      id="vibe"
      className="relative py-32 px-4 bg-ink-900"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-mono text-rose-500 text-sm">06</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            Vibe Coding
          </h2>
        </div>

        <p className="text-stone-400 mb-12 max-w-2xl">
          一个人, 一台电脑, AI 协作. 用 Vibe Coding 工作流把想法变成产品.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 终端 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-xl border border-rose-500/20 bg-ink-800/80 backdrop-blur-sm overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-700/50 bg-ink-800">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-xs text-stone-500">
                ~/vibe-coding — zsh
              </span>
            </div>
            <div className="p-6 font-mono text-sm space-y-2 min-h-[280px]">
              {fakeTerminal.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className={
                    line.type === "user" ? "text-amber-500" : "text-stone-300"
                  }
                >
                  <span className="text-stone-600 mr-2">
                    {line.type === "user" ? "$" : "▸"}
                  </span>
                  {line.text}
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-amber-500 ml-1"
              />
            </div>
          </motion.div>

          {/* 统计 + 文案 */}
          <div>
            <div className="flex items-center gap-2 text-rose-500 mb-6">
              <Sparkles size={20} />
              <span className="font-mono text-sm">LIVE IN PRODUCTION</span>
            </div>

            <h3 className="font-display text-3xl md:text-4xl font-bold text-stone-100 mb-8 leading-tight">
              销售过程管理
              <br />
              诊断系统
            </h3>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {vibeStats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-bold text-rose-500">
                    {s.value}
                  </div>
                  <div className="text-xs text-stone-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href="https://github.com/wx-hh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-rose-500/40 text-rose-500 hover:bg-rose-500 hover:text-ink-900 transition-colors font-mono text-sm"
            >
              查看 GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 16.2: 提交**

```bash
git add components/sections/VibeCoding.tsx
git commit -m "feat(sections): VibeCoding 终端机 + 统计"
```

---

### Task 17: 创建 Advantages 区

**Files:**
- Create: `components/sections/Advantages.tsx`

- [ ] **Step 17.1: 写入 Advantages.tsx**

```tsx
"use client";

import { motion } from "framer-motion";
import { advantages } from "@/data/resume";

export default function Advantages() {
  return (
    <section className="relative py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">07</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            为什么是我
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative glass rounded-2xl p-8 overflow-hidden"
            >
              {/* hover 时大 emoji 装饰 */}
              <div className="text-5xl mb-4 transition-transform group-hover:scale-125 group-hover:-rotate-6">
                {a.icon}
              </div>
              <h3 className="font-display text-xl font-bold text-stone-100 mb-3 group-hover:text-amber-500 transition-colors">
                {a.title}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {a.desc}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 17.2: 提交**

```bash
git add components/sections/Advantages.tsx
git commit -m "feat(sections): Advantages"
```

---

### Task 18: 创建 Contact 区

**Files:**
- Create: `components/sections/Contact.tsx`

- [ ] **Step 18.1: 写入 Contact.tsx**

```tsx
"use client";

import { Github, Mail, BookOpen } from "lucide-react";
import { personalInfo } from "@/data/resume";
import MagneticButton from "@/components/core/MagneticButton";
import TextReveal from "@/components/core/TextReveal";

const channels = [
  {
    icon: Github,
    label: "GitHub",
    value: "@wx-hh",
    href: personalInfo.github,
    color: "hover:border-amber-500/60",
  },
  {
    icon: BookOpen,
    label: "Blog",
    value: "掘金",
    href: personalInfo.blog,
    color: "hover:border-emerald-500/60",
  },
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email || "—",
    href: personalInfo.email ? `mailto:${personalInfo.email}` : "#",
    color: "hover:border-rose-500/60",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-4xl text-center">
        <div className="flex items-baseline justify-center gap-4 mb-4">
          <span className="font-mono text-amber-500 text-sm">08</span>
        </div>

        <h2 className="font-display text-5xl md:text-7xl font-bold text-stone-100 mb-6 leading-tight">
          <TextReveal text="Let's build" by="word" />
          <br />
          <TextReveal text="something." by="word" className="text-amber-500" />
        </h2>

        <p className="text-stone-400 text-lg mb-16">
          如果你有项目合作 / 招聘机会 / 技术交流, 欢迎随时联系.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {channels.map((c) => {
            const Icon = c.icon;
            return (
              <MagneticButton
                key={c.label}
                as="a"
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl border border-ink-700 bg-ink-800/50 transition-colors ${c.color}`}
                strength={0.2}
              >
                <Icon size={28} className="text-stone-400 group-hover:text-amber-500 transition-colors" />
                <div className="font-mono text-xs text-stone-500">
                  {c.label}
                </div>
                <div className="text-stone-200">{c.value}</div>
              </MagneticButton>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 18.2: 提交**

```bash
git add components/sections/Contact.tsx
git commit -m "feat(sections): Contact"
```

---

### Task 19: 创建 Footer 区

**Files:**
- Create: `components/sections/Footer.tsx`

- [ ] **Step 19.1: 写入 Footer.tsx**

```tsx
export default function Footer() {
  return (
    <footer className="relative border-t border-ink-700/50 py-8 px-4">
      <div className="container mx-auto text-center">
        <p className="text-sm text-stone-500">
          © 2026 北城慌 · Built with{" "}
          <span className="text-amber-500">Next.js</span> +{" "}
          <span className="text-emerald-500">GSAP</span> ·{" "}
          <span className="font-display italic">Vibe Coding in action</span>
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 19.2: 提交**

```bash
git add components/sections/Footer.tsx
git commit -m "feat(sections): Footer"
```

---

### Task 20: 把 Navbar 移到 core 并改造

**Files:**
- Create: `components/core/Navbar.tsx`
- Delete: `components/Navbar.tsx`(旧)

- [ ] **Step 20.1: 创建 components/core/Navbar.tsx**

```tsx
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Mail } from "lucide-react";
import { personalInfo } from "@/data/resume";

const navItems = [
  { label: "关于", href: "#about" },
  { label: "技能", href: "#skills" },
  { label: "经历", href: "#timeline" },
  { label: "项目", href: "#projects" },
  { label: "Vibe", href: "#vibe" },
  { label: "联系", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-900/80 backdrop-blur-md border-b border-ink-700/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a
          href="#"
          className="font-display font-bold text-xl tracking-tight"
        >
          <span className="text-amber-500">&lt;</span>
          <span className="text-stone-100">北</span>
          <span className="text-amber-500"> /&gt;</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-stone-400 hover:text-amber-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3 ml-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-amber-500 transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-stone-400 hover:text-amber-500 transition-colors"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>

        <button
          className="md:hidden text-stone-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink-900/95 backdrop-blur-md border-t border-ink-700/50">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-stone-300 hover:text-amber-500 transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 20.2: 删除旧 Navbar**

```bash
cd "E:/dz/personal-homepage"
git rm components/Navbar.tsx
```

- [ ] **Step 20.3: 提交**

```bash
git add components/core/Navbar.tsx
git commit -m "refactor(core): Navbar 移到 core + 用 personalInfo"
```

---

### Task 21: 更新 layout.tsx

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 21.1: 重写 layout.tsx**

完全替换为:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/core/SmoothScroll";
import CustomCursor from "@/components/core/CustomCursor";
import ScrollProgress from "@/components/core/ScrollProgress";

export const metadata: Metadata = {
  title: "北城慌 · 高级前端开发工程师 · 数据可视化方向",
  description:
    "六年 Web 前端开发经验, 专注数据可视化与大屏方向. 主导过 3 个百万级可视化项目, Vibe Coding 实践者.",
  keywords: [
    "前端开发",
    "数据可视化",
    "ECharts",
    "Three.js",
    "Next.js",
    "Vibe Coding",
    "上海",
  ],
  authors: [{ name: "北城慌" }],
  openGraph: {
    title: "北城慌 · 高级前端开发工程师",
    description: "数据可视化方向 · Vibe Coding 实践者",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-ink-900 focus:rounded"
        >
          跳到主内容
        </a>
        <ScrollProgress />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  );
}
```

- [ ] **Step 21.2: 提交**

```bash
git add app/layout.tsx
git commit -m "refactor(layout): SmoothScroll + CustomCursor + ScrollProgress + 跳过链接"
```

---

### Task 22: 更新 page.tsx

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 22.1: 重写 page.tsx**

完全替换为:

```tsx
import Navbar from "@/components/core/Navbar";
import Loading from "@/components/sections/Loading";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Numbers from "@/components/sections/Numbers";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Projects from "@/components/sections/Projects";
import VibeCoding from "@/components/sections/VibeCoding";
import Advantages from "@/components/sections/Advantages";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SectionDivider from "@/components/core/SectionDivider";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-ink-900 text-stone-100">
      <Loading />
      <Navbar />

      <div className="relative z-10">
        <Hero />
        <SectionDivider variant="wire" />
        <About />
        <SectionDivider variant="wire" />
        <Numbers />
        <SectionDivider variant="wire" />
        <Skills />
        <SectionDivider variant="wire" />
        <Timeline />
        <SectionDivider variant="wire" />
        <Projects />
        <SectionDivider variant="slash" />
        <VibeCoding />
        <SectionDivider variant="wave" />
        <Advantages />
        <SectionDivider variant="wire" />
        <Contact />
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
```

- [ ] **Step 22.2: 提交**

```bash
git add app/page.tsx
git commit -m "refactor(page): 装配新 sections"
```

---

### Task 23: 更新 globals.css

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 23.1: 在文件末尾追加**

```css
/* Reduced motion: 关闭所有装饰动画 */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* 隐藏原生光标(自定义光标接管) */
@media (pointer: fine) {
  html.has-custom-cursor,
  html.has-custom-cursor * {
    cursor: none !important;
  }
}

/* 跳过链接 */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.focus\:not-sr-only:focus {
  position: static;
  width: auto;
  height: auto;
  padding: 1rem;
  margin: 0;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
```

- [ ] **Step 23.2: 提交**

```bash
git add app/globals.css
git commit -m "style: reduced-motion + 跳过链接 + 自定义光标覆盖"
```

---

### Task 24: 启用自定义光标覆盖

**Files:**
- Modify: `app/globals.css` (追加一行规则启用光标覆盖)

- [ ] **Step 24.1: 在 layout.tsx 的 body 标签上加 className**

修改 `app/layout.tsx`, 把:
```tsx
<body className="antialiased">
```
改成:
```tsx
<body className="antialiased has-custom-cursor">
```

- [ ] **Step 24.2: 提交**

```bash
git add app/layout.tsx
git commit -m "fix(layout): 启用 has-custom-cursor 覆盖"
```

---

### Task 25: 删除所有旧文件

**Files:**
- Delete: 一堆旧文件

- [ ] **Step 25.1: 删除旧组件**

```bash
cd "E:/dz/personal-homepage"
git rm components/SkillsRadar.tsx
git rm components/SkillsSection.tsx
git rm components/Projects.tsx
git rm components/GlobalProjects.tsx
git rm components/Hero3D.tsx
git rm components/Earth3D.tsx
git rm components/Background3D.tsx
git rm components/About.tsx
git rm components/Hero.tsx
git rm components/Timeline.tsx
git rm components/VibeCoding.tsx
git rm components/Advantages.tsx
git rm components/Contact.tsx
git rm components/backgrounds/CursorGlow.tsx
git rm components/backgrounds/SectionBackgrounds.tsx
```

> 注: 如果某些文件已被新文件取代, git rm 会成功(因为没在工作区引用).

- [ ] **Step 25.2: 验证 components/ 目录只剩 Navbar.tsx 旧的(应当为空目录)**

```bash
cd "E:/dz/personal-homepage"
ls components/
# 期望: 空, 因为 Navbar.tsx 在 Task 20 已删除, 移到 core/
```

如果还有残留, 继续 `git rm`.

- [ ] **Step 25.3: 删除空 components/ 目录(如需要)**

```bash
cd "E:/dz/personal-homepage"
ls components/
# 如果空目录在 git 中残留, 不影响构建
```

- [ ] **Step 25.4: 提交**

```bash
git add -A
git commit -m "chore: 删除旧组件文件(被新 sections/ 取代)"
```

---

### Task 26: 验证构建

**Files:** (无)

- [ ] **Step 26.1: TypeScript 检查**

```bash
cd "E:/dz/personal-homepage"
npx tsc --noEmit
```

Expected: 无错误输出.

- [ ] **Step 26.2: Next.js 构建**

```bash
cd "E:/dz/personal-homepage"
npm run build
```

Expected: 构建成功, 输出到 `./out`.

- [ ] **Step 26.3: 启动 dev 并访问**

```bash
cd "E:/dz/personal-homepage"
npm run dev
```

打开 `http://localhost:3000` 在浏览器手动检查:
- [ ] Loading 帷幕显示并消失
- [ ] Hero 3D 场景渲染
- [ ] 滚动平滑(Lenis)
- [ ] 鼠标光标为自定义圆环
- [ ] 区块顺序与 spec 一致
- [ ] 移动端布局正常
- [ ] 控制台无报错

- [ ] **Step 26.4: Lighthouse 性能粗测**

打开 Chrome DevTools → Lighthouse → 勾选 Performance → Analyze.

期望: Performance > 80, LCP < 2.5s.

- [ ] **Step 26.5: 提交(如修改)**

```bash
git status
# 如果有自动 fix, 提交:
git add -A
git commit -m "fix: 构建验证中发现的微调"
```

---

### Task 27: 推送 + 合并

**Files:** (无)

- [ ] **Step 27.1: 推送 main**

```bash
cd "E:/dz/personal-homepage"
git push origin main
```

如果推送失败(网络), 不阻塞 — 本地提交完整保留.

- [ ] **Step 27.2: 归档归档**

完成, 在备份分支 `backup/before-redesign` 和本地拷贝 `personal-homepage.backup.20260625` 中保留完整旧版本.

---

## 自检清单(写完后)

- [x] 每个 section 组件都有对应 task(Tasks 9-19)
- [x] 每个 core 组件都有对应 task(Tasks 3-7, 20)
- [x] 数据演进在 Task 2 + Task 14
- [x] 装配 + 全局在 Tasks 21-24
- [x] 清理在 Task 25
- [x] 验证在 Task 26
- [x] 所有删除都有 `git rm` 步骤
- [x] 类型名称在 types 任务和数据任务之间一致(`PersonalInfo`, `Stat`, `Skill`, `RadarPoint`, `Experience`, `Project`, `Advantage`)
- [x] 无 placeholder / TBD / TODO
- [x] 每个 task 都有 commit 步骤
- [x] 每个 task 都引用了真实文件路径
- [x] 频繁提交(27 个 task = 27+ 个 commit)

---

## 执行选项

Plan 完成, 存档于 `docs/superpowers/plans/2026-06-25-personal-homepage-redesign-plan.md`.

两种执行方式:

**1. Subagent-Driven (推荐)**
- 每个 Task 派一个 fresh subagent 执行
- 我在 Task 之间 review
- 速度快, 隔离好

**2. Inline Execution**
- 在当前会话按顺序执行
- 每个 Task 后做 checkpoint 让你 review
- 上下文压力较大, 但你实时可见

你想用哪种？