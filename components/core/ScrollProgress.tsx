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
        className="h-full w-full origin-left bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500"
        style={{
          transform: `scaleX(${progress})`,
          transition: "transform 80ms linear",
        }}
      />
    </div>
  );
}
