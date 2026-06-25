import dynamic from "next/dynamic";
import Navbar from "@/components/core/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import GlobalProjects from "@/components/GlobalProjects";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import VibeCoding from "@/components/VibeCoding";
import Advantages from "@/components/Advantages";
import Contact from "@/components/Contact";
import CursorGlow from "@/components/backgrounds/CursorGlow";

// 动态导入 3D 背景,避免阻塞首屏
const Background3D = dynamic(() => import("@/components/Background3D"), {
  ssr: false,
});

// 技能雷达图客户端组件
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-ink-900 text-stone-100">
      {/* 3D 粒子背景 */}
      <Background3D />

      {/* 导航 */}
      <Navbar />

      {/* 内容 */}
      <div className="relative z-10">
        <Hero />
        <About />
        <GlobalProjects />
        <SkillsSection />
        <Timeline />
        <Projects />
        <VibeCoding />
        <Advantages />
        <Contact />
      </div>

      {/* 页脚 */}
      <footer className="relative z-10 border-t border-ink-700/50 bg-ink-900/80 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-stone-500">
            © 2026 Your Name · Built with{" "}
            <span className="text-accent-amber">Next.js</span> +{" "}
            <span className="text-accent-emerald">Three.js</span> ·{" "}
            <span className="font-display italic">Vibe Coding in action</span>
          </p>
        </div>
      </footer>

      {/* 鼠标光晕 - 简洁优雅 */}
      <CursorGlow />
    </main>
  );
}