"use client";

import { motion } from "framer-motion";
import { personalInfo, stats } from "@/data/resume";
import { DotsBackground } from "@/components/backgrounds/SectionBackgrounds";

// 将渐变映射到纯色文字
function getTextColor(gradient: string): string {
  if (gradient.startsWith("from-amber")) return "text-amber-500";
  if (gradient.startsWith("from-emerald")) return "text-emerald-500";
  if (gradient.startsWith("from-rose")) return "text-rose-500";
  if (gradient.startsWith("from-lime")) return "text-lime-500";
  if (gradient.startsWith("from-orange")) return "text-orange-500";
  if (gradient.startsWith("from-red")) return "text-red-600";
  return "text-amber-500";
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-4 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-50">
        <DotsBackground />
      </div>
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">关于</span>
            <span className="text-accent-amber"> 我</span>
          </h2>
          <div className="w-20 h-1 bg-accent-amber mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 左侧:文字介绍 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-stone-300 text-lg leading-relaxed mb-6">
              {personalInfo.summary}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-stone-500 w-20">
                  location
                </span>
                <span className="text-stone-200">📍 {personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-stone-500 w-20">
                  role
                </span>
                <span className="text-stone-200">
                  🚀 {personalInfo.title}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-stone-500 w-20">
                  focus
                </span>
                <span className="text-stone-200">
                  📊 数据可视化 / 大屏 / Vibe Coding
                </span>
              </div>
            </div>
          </motion.div>

          {/* 右侧:数据卡片 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 card-hover"
              >
                <div
                  className={`font-display font-bold text-4xl mb-2 ${getTextColor(stat.color)}`}
                >
                  {stat.value}
                  <span className="text-2xl">{stat.suffix}</span>
                </div>
                <div className="text-sm text-stone-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}