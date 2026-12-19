"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { personalInfo } from "@/data/resume";
import TextReveal from "@/components/core/TextReveal";
import MagneticButton from "@/components/core/MagneticButton";
import { useReducedMotion } from "@/lib/motion";

const SkillSphere = dynamic(() => import("@/components/effects/SkillSphere"), {
  ssr: false,
});

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden"
    >
      <SkillSphere />

      <div className="container mx-auto max-w-6xl relative z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-center"
        >
          {/* 顶部徽章 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/5 mb-8">
            <span className="text-sm text-stone-300">
              六年经验 · 数据可视化方向 · Vibe Coding 实践者
            </span>
          </div>

          {/* 主标题 */}
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tight mb-6">
            <TextReveal
              text={personalInfo.name}
              className="text-stone-100"
              by="char"
            />
          </h1>

          {/* 副标题 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="text-2xl md:text-3xl lg:text-4xl mb-8 font-display font-medium text-amber-500"
          >
            {personalInfo.title}
          </motion.div>

          {/* 子标题 */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6 }}
            className="text-lg md:text-xl text-stone-400 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            {personalInfo.subtitle}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8 }}
            className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-amber-500 text-ink-900 font-semibold hover:bg-amber-400 transition-colors"
              strength={0.25}
            >
              查看作品
              <ArrowRight
                size={18}
                strokeWidth={2.25}
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden
              />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-stone-700 text-stone-300 hover:border-emerald-500 hover:text-emerald-500 transition-colors"
              strength={0.25}
            >
              <Mail
                size={17}
                strokeWidth={2}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                aria-hidden
              />
              联系我
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* 滚动指示器 */}
        {!reduced && (
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 3.2 },
              y: { duration: 2, repeat: Infinity },
            }}
            className="pointer-events-auto absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-500 hover:text-amber-500 transition-colors"
            aria-label="向下滚动"
          >
            <ArrowDown size={24} />
          </motion.a>
        )}
      </div>
    </section>
  );
}
