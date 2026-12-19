"use client";

import { motion } from "framer-motion";
import { Sparkles, Check, ArrowUpRight } from "lucide-react";

const fakeTerminal = [
  { type: "user", text: "帮我做一个销售诊断系统" },
  { type: "ai", text: "已生成产品需求文档 (PRD.md)" },
  { type: "ai", text: "已搭建 Next.js + Prisma 项目脚手架" },
  { type: "user", text: "加一个 AI 报告生成模块" },
  { type: "ai", text: "集成 Vercel AI SDK, 6 大诊断维度已就绪" },
  { type: "ai", text: "部署成功 · v1.0.0 live" },
];

const vibeStats = [
  { value: "2", label: "个月从 0 到 1" },
  { value: "5x", label: "效率提升" },
  { value: "50+", label: "GitHub Stars" },
];

export default function VibeCoding() {
  return (
    <section
      id="vibe"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-mono text-rose-500 text-sm">06</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            Vibe Coding
          </h2>
        </div>

        <p className="text-stone-400 mb-12 max-w-2xl">
          一个人, 一台电脑, AI 协作. 用 Vibe Coding 工作流把想法变成产品.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 终端 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-xl border border-rose-500/20 bg-ink-800/80 backdrop-blur-sm overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-ink-700/50 bg-ink-800">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-xs text-stone-500">
                ~/vibe-coding — zsh
              </span>
            </div>
            <div className="p-6 font-mono text-sm space-y-2 min-h-[280px]">
              {fakeTerminal.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className={`flex items-start gap-2 ${
                    line.type === "user" ? "text-amber-500" : "text-stone-300"
                  }`}
                >
                  {line.type === "user" ? (
                    <span className="text-stone-600 shrink-0">$</span>
                  ) : (
                    <Check
                      size={15}
                      className="text-emerald-500 shrink-0 mt-0.5"
                      aria-hidden
                    />
                  )}
                  <span>{line.text}</span>
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-amber-500 ml-1"
              />
            </div>
          </motion.div>

          {/* 统计 + 文案 */}
          <div>
            <div className="flex items-center gap-2 text-rose-500 mb-6">
              <Sparkles size={20} />
              <span className="font-mono text-sm">LIVE IN PRODUCTION</span>
            </div>

            <h3 className="font-display text-3xl md:text-4xl font-bold text-stone-100 mb-8 leading-tight">
              销售过程管理
              <br />
              诊断系统
            </h3>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {vibeStats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-bold text-rose-500">
                    {s.value}
                  </div>
                  <div className="text-xs text-stone-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href="https://github.com/wx-hh"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-rose-500/40 text-rose-500 hover:bg-rose-500 hover:text-ink-900 transition-colors font-mono text-sm"
            >
              查看 GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
