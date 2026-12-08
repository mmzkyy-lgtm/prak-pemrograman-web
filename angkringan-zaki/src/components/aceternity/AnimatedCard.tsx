"use client";

import { motion, MotionConfig } from "motion/react";
import React from "react";

export function AnimatedCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay }}
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="h-full"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
