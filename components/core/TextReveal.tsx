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
  const ref = useRef<HTMLElement | null>(null);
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
    // @ts-expect-error polymorphic Tag ref type
    <Tag ref={ref} className={className} aria-label={text}>
      {units.map((u, i) => (
        <span
          key={i}
          className="reveal-unit inline-block opacity-0"
          style={{ whiteSpace: "pre" }}
        >
          {u === " " ? " " : u}
        </span>
      ))}
    </Tag>
  );
}
