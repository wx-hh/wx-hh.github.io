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
