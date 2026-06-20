"use client";

import { motion } from "framer-motion";
import { Phone, Github, MapPin, MessageCircle } from "lucide-react";
import { personalInfo } from "@/data/resume";
import { RadarBackground } from "@/components/backgrounds/SectionBackgrounds";

const contacts = [
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: "text-emerald-500",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@wx-hh",
    href: personalInfo.github,
    color: "text-stone-100",
  },
  {
    icon: MessageCircle,
    label: "微信",
    value: "扫码加好友",
    href: "#",
    color: "text-emerald-500",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: "#",
    color: "text-rose-500",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <RadarBackground />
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
            <span className="text-stone-100">联系</span>
            <span className="text-accent-amber"> 我</span>
          </h2>
          <div className="w-20 h-1 bg-accent-amber mx-auto rounded-full" />
          <p className="text-stone-400 mt-6 max-w-2xl mx-auto">
            欢迎交流数据可视化、前端工程化、Vibe Coding 等话题
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contacts.map((c, idx) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-2xl p-6 card-hover flex items-center gap-4 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-ink-700/50 flex items-center justify-center ${c.color} group-hover:scale-110 transition-transform`}
                >
                  <Icon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-stone-500 font-mono mb-1">
                    {c.label}
                  </div>
                  <div className="text-stone-200 font-medium truncate">
                    {c.value}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-12 text-center"
        >
          <div className="font-display font-bold text-2xl md:text-3xl text-stone-100 mb-4">
            一起做点有趣的事?
          </div>
          <p className="text-stone-400 mb-8 max-w-xl mx-auto">
            数据可视化项目 · 前端工程化咨询 · Vibe Coding 经验分享
          </p>
          <a
            href={`tel:${personalInfo.phone}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent-amber text-ink-900 font-bold hover:bg-accent-amber/90 transition-all hover:shadow-lg hover:shadow-accent-amber/20"
          >
            <Phone size={18} />
            电话沟通
          </a>
        </motion.div>
      </div>
    </section>
  );
}