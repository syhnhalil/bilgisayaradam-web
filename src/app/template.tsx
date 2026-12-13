"use client";

import { motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

// İlk yüklemede (SSR çıktısı) animasyon yapılmaz; LCP korunur.
// Sonraki istemci tarafı gezinmelerde sinematik giriş uygulanır.
let isFirstLoad = true;

export default function Template({ children }: { children: ReactNode }) {
  const animateIn = !isFirstLoad;

  useEffect(() => {
    isFirstLoad = false;
  }, []);

  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 28 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
