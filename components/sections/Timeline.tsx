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
                  className="text-sm font-mono mb-3 text-amber-500"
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
