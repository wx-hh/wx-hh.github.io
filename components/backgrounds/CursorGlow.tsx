"use client";

import { useEffect, useRef } from "react";

// 简洁优雅的鼠标光晕 - 跟随鼠标的多层彩色光圈
export default function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMove);

    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 平滑跟随
      glowX += (mouseX - glowX) * 0.18;
      glowY += (mouseY - glowY) * 0.18;

      // 三层光晕(琥珀主色)
      const layers = [
        { radius: 240, opacity: 0.06, color: [245, 158, 11] },
        { radius: 140, opacity: 0.1, color: [245, 158, 11] },
        { radius: 60, opacity: 0.18, color: [251, 191, 36] },
      ];

      layers.forEach(({ radius, opacity, color }) => {
        const gradient = ctx.createRadialGradient(
          glowX,
          glowY,
          0,
          glowX,
          glowY,
          radius
        );
        gradient.addColorStop(
          0,
          `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${opacity})`
        );
        gradient.addColorStop(
          0.5,
          `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${opacity * 0.3})`
        );
        gradient.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(glowX - radius, glowY - radius, radius * 2, radius * 2);
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[55]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}