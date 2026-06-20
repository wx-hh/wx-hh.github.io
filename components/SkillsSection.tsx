"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { skills } from "@/data/resume";
import { CodeRainBackground } from "@/components/backgrounds/SectionBackgrounds";

// 动态导入 ECharts 避免 SSR 问题
const SkillsRadar = dynamic(() => import("./SkillsRadar"), { ssr: false });

const categories = Array.from(new Set(skills.map((s) => s.category)));

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <CodeRainBackground />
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
            <span className="text-stone-100">技术</span>
            <span className="text-accent-emerald"> 雷达</span>
          </h2>
          <div className="w-20 h-1 bg-accent-emerald mx-auto rounded-full" />
          <p className="text-stone-400 mt-6 max-w-2xl mx-auto">
            数据可视化方向全栈能力 · 多维度技术栈分布
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧:雷达图 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 h-[500px]"
          >
            <SkillsRadar />
          </motion.div>

          {/* 右侧:技能列表 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {categories.map((category, catIdx) => (
              <div key={category}>
                <h3 className="font-display font-semibold text-lg text-accent-amber mb-3">
                  {category}
                </h3>
                <div className="space-y-3">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill, i) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIdx * 0.1 + i * 0.05 }}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm text-stone-300">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs text-stone-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-ink-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: catIdx * 0.1 + i * 0.05,
                              ease: "easeOut",
                            }}
                            className="h-full bg-amber-500 rounded-full"
                          />
                        </div>
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}