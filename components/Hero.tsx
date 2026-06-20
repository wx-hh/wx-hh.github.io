"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowDown, Sparkles, Code2 } from "lucide-react";
import { personalInfo } from "@/data/resume";

// 动态加载 3D 装饰
const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden">
      {/* 3D 装饰背景 */}
      <Hero3D />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* 顶部徽章 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-amber/30 bg-accent-amber/5 mb-8"
          >
            <Sparkles size={14} className="text-accent-amber" />
            <span className="text-sm text-stone-300">
              六年经验 · 数据可视化方向 · Vibe Coding 实践者
            </span>
          </motion.div>

          {/* 主标题 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6"
          >
            <span className="text-stone-100">{personalInfo.name}</span>
          </motion.h1>

          {/* 副标题 - 打字机效果 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl lg:text-4xl mb-8 font-display font-medium"
          >
            <span className="cursor-blink text-accent-amber">
              {personalInfo.title}
            </span>
          </motion.div>

          {/* 副副标题 */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-lg md:text-xl text-stone-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {personalInfo.subtitle}
          </motion.p>

          {/* CTA 按钮 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-amber text-ink-900 font-semibold hover:bg-accent-amber/90 transition-all hover:shadow-lg hover:shadow-accent-amber/20"
            >
              <Code2 size={18} />
              查看作品
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-stone-700 text-stone-300 hover:border-accent-emerald hover:text-accent-emerald transition-colors"
            >
              联系我
            </a>
          </motion.div>

          {/* 数据卡片 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {[
              { label: "工作经验", value: "6+", suffix: "年" },
              { label: "主导项目", value: "30+", suffix: "个" },
              { label: "服务用户", value: "8k+", suffix: "人" },
              { label: "代码提交", value: "12k+", suffix: "行" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="glass rounded-xl p-4 card-hover"
              >
                <div className="font-display font-bold text-3xl md:text-4xl text-accent-amber">
                  {stat.value}
                </div>
                <div className="text-xs text-stone-500 mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* 滚动指示器 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-stone-500 hover:text-accent-amber transition-colors"
          >
            <ArrowDown size={24} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}