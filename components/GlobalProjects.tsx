"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Globe2, MousePointer2, RotateCw } from "lucide-react";

// 动态导入避免 SSR
const Earth3D = dynamic(() => import("./Earth3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="font-mono text-sm text-stone-500">
        loading globe...
      </div>
    </div>
  ),
});

const STATS = [
  { label: "服务城市", value: "5+", color: "text-amber-500" },
  { label: "服务用户", value: "8k+", color: "text-emerald-500" },
  { label: "核心项目", value: "6", color: "text-rose-500" },
  { label: "行业覆盖", value: "5+", color: "text-lime-500" },
];

const CITIES = [
  { name: "上海", role: "总部 · 主战场", isPrimary: true },
  { name: "北京", role: "客户交付" },
  { name: "深圳", role: "客户交付" },
  { name: "杭州", role: "Vibe Coding 实验室" },
  { name: "成都", role: "客户交付" },
];

export default function GlobalProjects() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-emerald/30 bg-accent-emerald/5 mb-6">
            <Globe2 size={14} className="text-accent-emerald" />
            <span className="text-sm text-stone-300">3D Interactive Globe</span>
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">全球</span>
            <span className="text-accent-emerald"> 项目足迹</span>
          </h2>
          <div className="w-20 h-1 bg-accent-emerald mx-auto rounded-full mb-6" />
          <p className="text-stone-400 max-w-2xl mx-auto">
            拖拽旋转 · 滚轮缩放 · 点击交互 · 用 Three.js 构建的程序化 3D 地球
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-stretch">
          {/* 左侧:3D 地球 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative glass rounded-2xl overflow-hidden h-[600px]"
          >
            <Earth3D />

            {/* 操作提示 */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-500 font-mono pointer-events-none">
              <div className="flex items-center gap-2">
                <MousePointer2 size={14} className="text-accent-amber" />
                <span>拖拽旋转</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCw size={14} className="text-accent-emerald" />
                <span>滚轮缩放</span>
              </div>
            </div>
          </motion.div>

          {/* 右侧:城市列表 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* 统计卡片 */}
            <div className="grid grid-cols-2 gap-3">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-4"
                >
                  <div
                    className={`font-display font-bold text-2xl ${stat.color}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-stone-500 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 城市列表 */}
            <div className="glass rounded-2xl p-5">
              <div className="text-xs text-stone-500 font-mono mb-3 flex items-center justify-between">
                <span>coverage</span>
                <span className="text-accent-emerald">
                  {CITIES.length} cities
                </span>
              </div>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-2">
                {CITIES.map((city, i) => (
                  <motion.div
                    key={city.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between py-2 border-b border-ink-700/30 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          city.isPrimary
                            ? "bg-amber-500"
                            : "bg-emerald-500"
                        }`}
                      />
                      <span className="text-sm text-stone-200">
                        {city.name}
                      </span>
                    </div>
                    <span className="text-xs text-stone-500">
                      {city.role}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}