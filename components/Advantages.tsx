"use client";

import { motion } from "framer-motion";
import { advantages } from "@/data/resume";

const colorMap = [
  { text: "text-amber-500", bg: "bg-amber-500/10" },
  { text: "text-emerald-500", bg: "bg-emerald-500/10" },
  { text: "text-rose-500", bg: "bg-rose-500/10" },
  { text: "text-lime-500", bg: "bg-lime-500/10" },
  { text: "text-orange-500", bg: "bg-orange-500/10" },
];

export default function Advantages() {
  return (
    <section className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">个人</span>
            <span className="text-accent-emerald"> 优势</span>
          </h2>
          <div className="w-20 h-1 bg-accent-emerald mx-auto rounded-full" />
          <p className="text-stone-400 mt-6 max-w-2xl mx-auto">
            避免笼统形容词 · 全部用具体事实表达
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => {
            const colors = colorMap[idx % colorMap.length];
            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 card-hover group"
              >
                <div className="text-5xl mb-4">{adv.icon}</div>
                <h3
                  className={`font-display font-bold text-xl mb-3 ${colors.text}`}
                >
                  {adv.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {adv.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}