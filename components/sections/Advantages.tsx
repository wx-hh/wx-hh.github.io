"use client";

import { motion } from "framer-motion";
import { Target, Rocket, Bot, BookOpen, Handshake, type LucideIcon } from "lucide-react";
import { advantages } from "@/data/resume";
import type { AdvantageIcon } from "@/types/resume";

const iconMap: Record<AdvantageIcon, LucideIcon> = {
  target: Target,
  rocket: Rocket,
  bot: Bot,
  book: BookOpen,
  handshake: Handshake,
};

export default function Advantages() {
  return (
    <section className="relative py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4 mb-16">
          <span className="font-mono text-amber-500 text-sm">07</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-100">
            为什么是我
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((a, i) => {
            const Icon = iconMap[a.icon];
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative glass rounded-2xl p-8 overflow-hidden"
              >
                {/* hover 时图标轻微放大倾斜 */}
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-500 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon size={24} strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="font-display text-xl font-bold text-stone-100 mb-3 group-hover:text-amber-500 transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {a.desc}
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
