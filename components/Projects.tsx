"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Star } from "lucide-react";
import { projects } from "@/data/resume";

// 颜色映射
function getAccentColor(gradient: string): string {
  if (gradient.startsWith("from-amber")) return "text-amber-500";
  if (gradient.startsWith("from-emerald")) return "text-emerald-500";
  if (gradient.startsWith("from-rose")) return "text-rose-500";
  if (gradient.startsWith("from-lime")) return "text-lime-500";
  if (gradient.startsWith("from-orange")) return "text-orange-500";
  if (gradient.startsWith("from-red")) return "text-red-600";
  return "text-amber-500";
}

function getBgColor(gradient: string): string {
  if (gradient.startsWith("from-amber")) return "bg-amber-500/10";
  if (gradient.startsWith("from-emerald")) return "bg-emerald-500/10";
  if (gradient.startsWith("from-rose")) return "bg-rose-500/10";
  if (gradient.startsWith("from-lime")) return "bg-lime-500/10";
  if (gradient.startsWith("from-orange")) return "bg-orange-500/10";
  if (gradient.startsWith("from-red")) return "bg-red-600/10";
  return "bg-amber-500/10";
}

function getGlowColor(gradient: string): string {
  if (gradient.startsWith("from-amber")) return "rgba(245,158,11,0.3)";
  if (gradient.startsWith("from-emerald")) return "rgba(16,185,129,0.3)";
  if (gradient.startsWith("from-rose")) return "rgba(244,63,94,0.3)";
  if (gradient.startsWith("from-lime")) return "rgba(132,204,22,0.3)";
  if (gradient.startsWith("from-orange")) return "rgba(249,115,22,0.3)";
  if (gradient.startsWith("from-red")) return "rgba(220,38,38,0.3)";
  return "rgba(245,158,11,0.3)";
}

// 3D 倾斜项目卡片
function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 平滑过渡
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  // 高光位置
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const glowColor = getGlowColor(project.color);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer"
    >
      <motion.div
        className="glass rounded-2xl p-6 h-full flex flex-col relative overflow-hidden"
        style={{
          boxShadow: `0 10px 30px ${glowColor}`,
        }}
      >
        {/* 鼠标跟随高光 */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: `radial-gradient(circle at ${glareX.get()} ${glareY.get()}, rgba(255,255,255,0.08), transparent 60%)`,
          }}
        />

        {/* 头部 */}
        <div
          className="flex items-start justify-between mb-4"
          style={{ transform: "translateZ(20px)" }}
        >
          <div
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-mono ${getBgColor(project.color)} ${getAccentColor(project.color)}`}
          >
            {project.isVibe ? "🤖 Vibe Coding" : `0${project.id}`}
          </div>
          {project.featured && (
            <Star size={16} className="text-amber-500 fill-amber-500" />
          )}
        </div>

        {/* 标题 */}
        <h3
          className="font-display font-bold text-xl text-stone-100 mb-2 group-hover:text-accent-amber transition-colors"
          style={{ transform: "translateZ(30px)" }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm text-stone-500 mb-4"
          style={{ transform: "translateZ(15px)" }}
        >
          {project.subtitle}
        </p>

        {/* 元信息 */}
        <div
          className="space-y-2 mb-4 text-xs"
          style={{ transform: "translateZ(10px)" }}
        >
          <div className="flex items-center gap-2 text-stone-500">
            <span className="font-mono text-stone-600">period</span>
            <span>{project.period}</span>
          </div>
          <div className="flex items-center gap-2 text-stone-500">
            <span className="font-mono text-stone-600">role</span>
            <span className={getAccentColor(project.color)}>
              {project.role}
            </span>
          </div>
        </div>

        {/* 亮点 */}
        <ul
          className="space-y-1.5 mb-4 flex-1"
          style={{ transform: "translateZ(10px)" }}
        >
          {project.highlights.map((h, i) => (
            <li
              key={i}
              className="text-sm text-stone-400 flex items-start gap-2"
            >
              <span
                className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${getBgColor(project.color)}`}
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* 技术栈 */}
        <div
          className="flex flex-wrap gap-1.5 mb-4"
          style={{ transform: "translateZ(15px)" }}
        >
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-xs font-mono bg-ink-700/50 text-stone-400 border border-ink-700"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 text-xs font-mono text-stone-500">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* 操作 */}
        <div
          className="flex gap-3 pt-4 border-t border-ink-700/50"
          style={{ transform: "translateZ(20px)" }}
        >
          <button className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-accent-amber transition-colors">
            <ExternalLink size={14} />
            详情
          </button>
          {project.isVibe && (
            <button className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-accent-emerald transition-colors">
              <Github size={14} />
              GitHub
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">
            <span className="text-stone-100">项目</span>
            <span className="text-accent-amber"> 作品</span>
          </h2>
          <div className="w-20 h-1 bg-accent-amber mx-auto rounded-full" />
          <p className="text-stone-400 mt-6 max-w-2xl mx-auto">
            鼠标悬停体验 3D 倾斜交互 · 从企业级数据驾驶舱到 Vibe Coding 独立项目
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}