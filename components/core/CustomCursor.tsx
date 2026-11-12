"use client";

import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  hoverScale?: number;
}

export default function CustomCursor({ hoverScale = 1.6 }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  // 帧 id 存 ref，循环内持续更新同一份 id，cleanup 才能取消到最新一帧
  const rafRef = useRef<number | null>(null);
  // hover 用 ref 而非 state：交互变化不应重建 effect，否则会叠加新的 RAF 循环
  const hoverRef = useRef(false);
  const [hidden, setHidden] = useState(true);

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
        }px, 0) scale(${hoverRef.current ? hoverScale : 1})`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      hoverRef.current = !!target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
      );
    };

    const onLeave = () => setHidden(true);
    const onEnter = () => setHidden(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [hoverScale]);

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
