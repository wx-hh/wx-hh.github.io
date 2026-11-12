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
