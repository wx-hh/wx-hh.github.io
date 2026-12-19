"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loaderQuotes } from "@/data/resume";

export default function Loading() {
  const [visible, setVisible] = useState(true);
  // 首屏必须与服务端输出一致, 否则会触发 hydration mismatch
  const [quote, setQuote] = useState(loaderQuotes[0]);

  useEffect(() => {
    // React 成功 hydrate 的信号：CSS 兜底交棒给 framer 的 exit 动画
    document.documentElement.classList.add("js-ready");
    // 仅在客户端挂载后再随机, 避免 SSR 与 CSR 文案不一致
    setQuote(loaderQuotes[Math.floor(Math.random() * loaderQuotes.length)]);
    const t = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#05070d] flex flex-col items-center justify-center curtain-fallback"
          aria-hidden
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl md:text-6xl font-bold text-amber-500 mb-8"
          >
            &lt;北 /&gt;
          </motion.div>
          <div className="w-48 h-px bg-ink-700 overflow-hidden">
            <motion.div
              className="h-full bg-amber-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
            />
          </div>
          <p className="mt-6 text-sm text-stone-500 font-mono">{quote}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
