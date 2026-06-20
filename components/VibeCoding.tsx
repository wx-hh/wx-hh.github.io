"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Clock, Rocket } from "lucide-react";
import { NeuralNetworkBackground } from "@/components/backgrounds/SectionBackgrounds";

export default function VibeCoding() {
  return (
    <section id="vibe" className="relative py-24 px-4 overflow-hidden">
      {/* 神经网络背景 */}
      <div className="absolute inset-0 opacity-40">
        <NeuralNetworkBackground />
      </div>

      <div className="container mx-auto max-w-6xl relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-rose/30 bg-accent-rose/5 mb-6">
            <Sparkles size={14} className="text-accent-rose" />
            <span className="text-sm text-stone-300">
              AI 辅助编程 · 2 个月从 0 到 1
            </span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">Vibe</span>
            <span className="text-accent-rose"> Coding</span>
          </h2>
          <div className="w-20 h-1 bg-accent-rose mx-auto rounded-full" />
          <p className="text-stone-400 mt-6 max-w-2xl mx-auto">
            销售过程管理诊断系统 · 独立完成产品设计、技术选型、代码开发到上线部署全流程
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧:工具链与流程 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="font-display font-bold text-2xl text-stone-100 mb-6">
              🚀 AI 协作开发工具链
            </h3>

            {[
              {
                icon: "🎯",
                title: "Claude (架构设计)",
                desc: "产品 PRD、技术选型、系统设计",
                color: "text-amber-500",
              },
              {
                icon: "💻",
                title: "Cursor (代码生成)",
                desc: "智能代码补全、重构、Bug 修复",
                color: "text-emerald-500",
              },
              {
                icon: "🎨",
                title: "v0 (UI 原型)",
                desc: "快速生成 UI 设计稿与组件",
                color: "text-rose-500",
              },
              {
                icon: "🔍",
                title: "ChatGPT (代码审查)",
                desc: "代码质量审查与最佳实践建议",
                color: "text-lime-500",
              },
            ].map((tool, i) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-4 card-hover flex items-center gap-4"
              >
                <div className="text-3xl">{tool.icon}</div>
                <div className="flex-1">
                  <div className={`font-display font-semibold ${tool.color}`}>
                    {tool.title}
                  </div>
                  <div className="text-sm text-stone-500 mt-1">
                    {tool.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* 右侧:项目成果数据 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="font-display font-bold text-2xl text-stone-100 mb-6">
              📊 项目成果
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: <Clock className="text-amber-500" size={20} />,
                  value: "60",
                  unit: "天",
                  label: "开发周期",
                },
                {
                  icon: <Zap className="text-emerald-500" size={20} />,
                  value: "5x",
                  unit: "",
                  label: "效率提升",
                },
                {
                  icon: <Rocket className="text-rose-500" size={20} />,
                  value: "12k",
                  unit: "+ 行",
                  label: "代码量",
                },
                {
                  icon: <Sparkles className="text-lime-500" size={20} />,
                  value: "85",
                  unit: "%",
                  label: "诊断准确率",
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {stat.icon}
                    <span className="text-xs text-stone-500 font-mono">
                      {stat.label}
                    </span>
                  </div>
                  <div className="font-display font-bold text-3xl text-stone-100">
                    {stat.value}
                    <span className="text-lg text-stone-500 ml-1">
                      {stat.unit}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 技术栈 */}
            <div className="glass rounded-xl p-5">
              <div className="text-xs text-stone-500 font-mono mb-3">
                tech_stack
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Next.js 14",
                  "TypeScript",
                  "Tailwind",
                  "Shadcn/UI",
                  "Prisma",
                  "SQLite",
                  "Vercel AI SDK",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded text-xs font-mono bg-ink-700/60 text-accent-amber"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="https://github.com/username/sales-diagnosis"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-3 rounded-xl bg-accent-rose text-stone-50 font-semibold hover:bg-accent-rose/90 transition-colors"
            >
              查看项目源码 →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}