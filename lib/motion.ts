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
