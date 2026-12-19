"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/resume";

const marquee = [
  ...new Set(skills.map((s) => s.name)),
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-32 px-4 overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">03</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            能力图谱
          </h2>
        </div>

        {/* 跑马灯 */}
        <div className="relative mb-16 overflow-hidden">
          <div
            className="flex gap-8 whitespace-nowrap animate-marquee"
            style={{ animation: "marquee 30s linear infinite" }}
          >
            {[...marquee, ...marquee].map((name, i) => (
              <span
                key={i}
                className="font-display text-4xl md:text-6xl font-bold text-stone-700 hover:text-amber-500 transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
          <style jsx>{`
            @keyframes marquee {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }
          `}</style>
        </div>

        {/* 技能条 */}
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <div className="flex justify-between mb-2">
                <span className="text-stone-200 font-mono text-sm">
                  {s.name}
                </span>
                <span className="text-stone-500 font-mono text-xs">
                  {s.category} · {s.level}
                </span>
              </div>
              <div className="h-1 bg-ink-700 rounded overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 group-hover:from-emerald-500 group-hover:to-emerald-400 transition-colors"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
