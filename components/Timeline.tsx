"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/resume";
import { FlowLineBackground } from "@/components/backgrounds/SectionBackgrounds";

const colorMap: Record<string, { text: string; border: string; bg: string }> = {
  "from-amber-500 to-orange-600": {
    text: "text-amber-500",
    border: "border-amber-500/50",
    bg: "bg-amber-500/10",
  },
  "from-emerald-500 to-teal-600": {
    text: "text-emerald-500",
    border: "border-emerald-500/50",
    bg: "bg-emerald-500/10",
  },
  "from-lime-500 to-emerald-700": {
    text: "text-lime-500",
    border: "border-lime-500/50",
    bg: "bg-lime-500/10",
  },
};

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <FlowLineBackground />
      </div>
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">工作</span>
            <span className="text-accent-rose"> 经历</span>
          </h2>
          <div className="w-20 h-1 bg-accent-rose mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* 中线 */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/50 via-emerald-500/30 to-transparent md:-translate-x-px" />

          {experiences.map((exp, idx) => {
            const colors = colorMap[exp.color] || colorMap["from-amber-500 to-orange-600"];
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`relative mb-12 md:grid md:grid-cols-2 md:gap-12 ${
                  isEven ? "" : "md:grid-flow-dense"
                }`}
              >
                {/* 节点 */}
                <div
                  className={`absolute left-4 md:left-1/2 top-6 w-3 h-3 rounded-full -translate-x-1/2 ${
                    isEven ? "bg-amber-500" : "bg-emerald-500"
                  } ring-4 ring-ink-900 z-10`}
                />

                {/* 内容卡片 */}
                <div
                  className={`ml-12 md:ml-0 ${
                    isEven ? "md:col-start-1 md:text-right md:pr-8" : "md:col-start-2 md:pl-8"
                  }`}
                >
                  <div
                    className="glass rounded-2xl p-6 card-hover"
                  >
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono ${colors.bg} ${colors.text} mb-3`}
                    >
                      <Briefcase size={12} />
                      {exp.period}
                    </div>
                    <h3 className="font-display font-bold text-xl text-stone-100 mb-1">
                      {exp.company}
                    </h3>
                    <div className={`text-sm font-medium ${colors.text} mb-3`}>
                      {exp.role}
                    </div>
                    <p className="text-stone-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* 占位 */}
                <div className={isEven ? "md:col-start-2" : "md:col-start-1 md:row-start-1"} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}