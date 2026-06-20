"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Mail } from "lucide-react";

const navItems = [
  { label: "关于", href: "#about" },
  { label: "技能", href: "#skills" },
  { label: "经历", href: "#timeline" },
  { label: "项目", href: "#projects" },
  { label: "Vibe Coding", href: "#vibe" },
  { label: "联系", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-900/80 backdrop-blur-md border-b border-ink-700/50"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-display font-bold text-xl tracking-tight"
        >
          <span className="text-accent-amber">&lt;</span>
          <span className="text-stone-100">北</span>
          <span className="text-accent-amber"> /&gt;</span>
        </a>

        {/* 桌面导航 */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-stone-400 hover:text-accent-amber transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3 ml-4">
            <a
              href="https://github.com/username"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-accent-amber transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="mailto:your.email@example.com"
              className="text-stone-400 hover:text-accent-amber transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* 移动端菜单按钮 */}
        <button
          className="md:hidden text-stone-100"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* 移动端菜单 */}
      {open && (
        <div className="md:hidden bg-ink-900/95 backdrop-blur-md border-t border-ink-700/50">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-stone-300 hover:text-accent-amber transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}