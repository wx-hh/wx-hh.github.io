import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name · 高级前端开发工程师 · 数据可视化方向",
  description:
    "六年 Web 前端开发经验,专注数据可视化与大屏方向。主导过 3 个百万级可视化项目,Vibe Coding 实践者。",
  keywords: [
    "前端开发",
    "数据可视化",
    "ECharts",
    "Three.js",
    "Next.js",
    "Vibe Coding",
    "上海",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name · 高级前端开发工程师",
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
    <html lang="zh-CN">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}