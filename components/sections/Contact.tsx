"use client";

import { Github } from "lucide-react";
import { personalInfo } from "@/data/resume";
import MagneticButton from "@/components/core/MagneticButton";
import TextReveal from "@/components/core/TextReveal";

// 真实邮箱与博客地址尚未提供，暂时只展示可用的 GitHub 入口
const channels = [
  {
    icon: Github,
    label: "GitHub",
    value: "@wx-hh",
    href: personalInfo.github,
    color: "hover:border-amber-500/60",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-4"
    >
      <div className="container mx-auto max-w-4xl text-center">
        <div className="flex items-baseline justify-center gap-4 mb-4">
          <span className="font-mono text-amber-500 text-sm">08</span>
        </div>

        <h2 className="font-display text-5xl md:text-7xl font-bold text-stone-100 mb-6 leading-tight">
          <TextReveal text="Let's build" by="word" />
          <br />
          <TextReveal text="something." by="word" className="text-amber-500" />
        </h2>

        <p className="text-stone-400 text-lg mb-16">
          如果你有项目合作 / 招聘机会 / 技术交流, 欢迎随时联系.
        </p>

        <div className="grid grid-cols-1 gap-6 max-w-sm mx-auto">
          {channels.map((c) => {
            const Icon = c.icon;
            return (
              <MagneticButton
                key={c.label}
                as="a"
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex flex-col items-center gap-3 p-6 rounded-2xl border border-ink-700 bg-ink-800/50 transition-colors ${c.color}`}
                strength={0.2}
              >
                <Icon size={28} className="text-stone-400 group-hover:text-amber-500 transition-colors" />
                <div className="font-mono text-xs text-stone-500">
                  {c.label}
                </div>
                <div className="text-stone-200">{c.value}</div>
              </MagneticButton>
            );
          })}
        </div>
      </div>
    </section>
  );
}
