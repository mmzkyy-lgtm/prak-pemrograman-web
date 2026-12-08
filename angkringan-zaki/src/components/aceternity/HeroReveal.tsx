"use client";

import { motion, MotionConfig } from "motion/react";
import React from "react";

/** Satu momen animasi saat halaman dibuka: judul, teks, dan tombol muncul bergantian. */
export function HeroReveal({ children }: { children: React.ReactNode[] }) {
  return (
    <MotionConfig reducedMotion="user">
      {React.Children.map(children, (child, i) => (
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.15 + i * 0.18, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </MotionConfig>
  );
}
