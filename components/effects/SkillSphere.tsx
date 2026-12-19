"use client";

import { useEffect, useRef } from "react";
import { skills } from "@/data/resume";
import { useLenis } from "@/components/core/SmoothScroll";

interface Tag {
  label: string;
  level: number;
  category: string;
}

// 技能名取斜杠前的主名称, 去掉括号注释, 作为球面标签
const TAGS: Tag[] = skills.map((s) => ({
  label: s.name
    .split(" / ")[0]
    .replace(/\s*\(.*\)$/, "")
    .trim(),
  level: s.level,
  category: s.category,
}));

// 按类别分配配色, 保持全站琥珀 / 翡翠 / 玫瑰 / 石灰的色板
const CATEGORY_COLOR: Record<string, string> = {
  可视化: "text-amber-500",
  工程化: "text-emerald-500",
  前沿: "text-rose-400",
  跨端: "text-rose-400",
  全栈: "text-emerald-400",
  前端框架: "text-stone-200",
};

// Fibonacci 球面均匀分布点, 避免标签扎堆
function fibonacciSphere(n: number): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
}

const POINTS = fibonacciSphere(TAGS.length);
const PERSPECTIVE = 1100;

export default function SkillSphere() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { lenis } = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const stateRef = useRef({
    radius: 320,
    yaw: 0.4,
    pitch: -0.12,
    targetPitch: -0.12,
    yawOffset: 0,
    targetYawOffset: 0,
    hovered: -1,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = stateRef.current;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      state.radius = Math.max(240, Math.min(420, Math.min(w, h) * 0.44));
    };
    resize();

    const onMove = (e: MouseEvent) => {
      const mx = (e.clientX / window.innerWidth) * 2 - 1;
      const my = (e.clientY / window.innerHeight) * 2 - 1;
      state.targetYawOffset = mx * 0.45;
      state.targetPitch = -0.12 + my * 0.28;
    };

    const paint = () => {
      const R = state.radius;
      const cosY = Math.cos(state.yaw + state.yawOffset);
      const sinY = Math.sin(state.yaw + state.yawOffset);
      const cosX = Math.cos(state.pitch);
      const sinX = Math.sin(state.pitch);

      for (let i = 0; i < POINTS.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const [ux, uy, uz] = POINTS[i];

        // 绕 X 轴俯仰, 再绕 Y 轴自转
        const y1 = uy * cosX - uz * sinX;
        const z1 = uy * sinX + uz * cosX;
        const x2 = ux * cosY + z1 * sinY;
        const z2 = -ux * sinY + z1 * cosY;

        const x = x2 * R;
        const y = y1 * R;
        const z = z2 * R;

        // 近大远小
        const k = PERSPECTIVE / (PERSPECTIVE - z);
        const depth = (z + R) / (2 * R); // 0 最远, 1 最近
        const hovered = state.hovered === i;

        // 中央标题区域自动淡出, 避免标签压住姓名与副标题
        const d = Math.hypot(x / (R * 0.8), y / (R * 0.78));
        const fade = Math.min(1, Math.max(0, (d - 0.72) / 0.4));
        const opacity = hovered ? 1 : (0.14 + depth * depth * 0.66) * fade;
        const scale = k * (hovered ? 1.28 : 1);

        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = fade < 0.05 && !hovered ? "none" : "auto";
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(
          2
        )}px, 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(depth * 100));
      }
    };

    paint();

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // 悬停时暂停自转, 方便瞄准点击
      const speed = state.hovered >= 0 ? 0 : 0.2;
      state.yaw += dt * speed;
      state.pitch += (state.targetPitch - state.pitch) * Math.min(1, dt * 4);
      state.yawOffset +=
        (state.targetYawOffset - state.yawOffset) * Math.min(1, dt * 4);

      paint();
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", resize);

    if (reduced) {
      // 减少动效: 只渲染静态一帧, 不开启循环
      paint();
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* 中心光晕, 让球体有「核心」感 */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: "min(84vmin, 780px)",
          height: "min(84vmin, 780px)",
          background:
            "radial-gradient(circle, rgba(245,158,11,0.10) 0%, rgba(245,158,11,0.04) 38%, transparent 68%)",
        }}
      />

      {TAGS.map((tag, i) => (
        <button
          key={tag.label}
          type="button"
          tabIndex={-1}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          onClick={() => {
            const el = document.querySelector("#skills");
            if (!el) return;
            // 优先交给 Lenis, 与全站平滑滚动保持一致
            if (lenisRef.current) {
              lenisRef.current.scrollTo(el as HTMLElement, { duration: 1.2 });
            } else {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }}
          onMouseEnter={() => {
            stateRef.current.hovered = i;
          }}
          onMouseLeave={() => {
            if (stateRef.current.hovered === i) stateRef.current.hovered = -1;
          }}
          className={`pointer-events-auto absolute left-1/2 top-1/2 whitespace-nowrap font-mono font-medium tracking-wide transition-colors duration-200 hover:text-amber-300 ${
            tag.level >= 90 ? "text-base md:text-lg" : "text-sm md:text-[15px]"
          } ${CATEGORY_COLOR[tag.category] ?? "text-stone-300"}`}
          style={{ opacity: 0, willChange: "transform, opacity" }}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
