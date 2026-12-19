"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, ChevronRight } from "lucide-react";
import { projects } from "@/data/resume";

type Filter = "all" | "featured";

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("featured");
  const list =
    filter === "featured"
      ? projects.filter((p) => p.featured || p.isVibe)
      : projects;

  return (
    <section
      id="projects"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-8">
          <span className="font-mono text-amber-500 text-sm">05</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            项目陈列
          </h2>
        </div>

        {/* 筛选 */}
        <div className="flex gap-2 mb-12">
          {(["featured", "all"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors ${
                filter === f
                  ? "bg-amber-500 text-ink-900"
                  : "border border-ink-700 text-stone-400 hover:border-amber-500/40"
              }`}
            >
              {f === "featured" ? "精选" : "全部"}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {list.map((p, i) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`group relative glass rounded-2xl p-8 overflow-hidden border border-ink-700/50 hover:border-amber-500/40 transition-colors ${
                p.isVibe ? "md:col-span-2" : ""
              }`}
            >
              {/* 顶部色条 */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.color}`}
              />

              {/* Vibe 标签 */}
              {p.isVibe && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-500 border border-rose-500/30 mb-4">
                  <Bot size={13} aria-hidden />
                  VIBE CODING
                </div>
              )}

              <div className="flex items-baseline justify-between gap-4 mb-2">
                <h3 className="font-display text-2xl font-bold text-stone-100 group-hover:text-amber-500 transition-colors">
                  {p.title}
                </h3>
                <span className="font-mono text-xs text-stone-500 shrink-0">
                  {p.period}
                </span>
              </div>

              <div className="text-sm text-stone-500 mb-4">{p.subtitle}</div>
              <div className="text-xs font-mono text-stone-400 mb-4">
                {p.role}
              </div>

              <ul className="space-y-2 mb-6">
                {p.highlights.map((h, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-stone-300 flex items-start gap-2"
                  >
                    <ChevronRight
                      size={15}
                      className="text-amber-500 mt-1 shrink-0"
                      aria-hidden
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-mono rounded border border-ink-700 text-stone-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
