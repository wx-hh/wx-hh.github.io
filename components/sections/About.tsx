"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/resume";
import TextReveal from "@/components/core/TextReveal";

const keywords = [
  "数据可视化",
  "ECharts",
  "Three.js",
  "Vue 3",
  "React",
  "TypeScript",
  "Vibe Coding",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-[80vh] flex items-center px-4 py-32"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-baseline gap-4 mb-12">
            <span className="font-mono text-amber-500 text-sm">01</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
              <TextReveal text="关于我" by="char" />
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <p className="text-lg md:text-xl text-stone-300 leading-relaxed">
                {personalInfo.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <span
                    key={k}
                    className="px-3 py-1 text-sm rounded-full border border-ink-700 bg-ink-800/50 text-stone-400 hover:border-amber-500/40 hover:text-amber-500 transition-colors"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <InfoRow label="所在地" value={personalInfo.location} />
              <InfoRow label="状态" value={personalInfo.status || ""} />
              <InfoRow label="到岗" value={personalInfo.availability || ""} />
              {personalInfo.email && (
                <InfoRow label="邮箱" value={personalInfo.email} />
              )}
              <InfoRow label="电话" value={personalInfo.phone} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-3 border-b border-ink-700/50 pb-3">
      <span className="font-mono text-xs text-stone-500 w-16">{label}</span>
      <span className="text-stone-200">{value}</span>
    </div>
  );
}
