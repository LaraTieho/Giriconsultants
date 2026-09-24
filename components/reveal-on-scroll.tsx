"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// Workhorse entry animation for section content across every page — fades
// and slides up ~20px once, the first time a section enters the viewport.
// Animates only transform/opacity for compositor-thread performance.
export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
