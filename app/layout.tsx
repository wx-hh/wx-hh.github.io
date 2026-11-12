import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/core/SmoothScroll";
import CustomCursor from "@/components/core/CustomCursor";
import ScrollProgress from "@/components/core/ScrollProgress";

export const metadata: Metadata = {
  title: "北城慌 · 高级前端开发工程师 · 数据可视化方向",
  description:
    "六年 Web 前端开发经验, 专注数据可视化与大屏方向. 主导过 3 个百万级可视化项目, Vibe Coding 实践者.",
  keywords: [
    "前端开发",
    "数据可视化",
    "ECharts",
    "Three.js",
    "Next.js",
    "Vibe Coding",
    "上海",
  ],
  authors: [{ name: "北城慌" }],
  openGraph: {
    title: "北城慌 · 高级前端开发工程师",
    description: "数据可视化方向 · Vibe Coding 实践者",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="has-custom-cursor">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-amber-500 focus:text-ink-900 focus:rounded"
        >
          跳到主内容
        </a>
        <ScrollProgress />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CustomCursor />
      </body>
    </html>
  );
}