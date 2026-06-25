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
