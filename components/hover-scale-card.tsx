"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export function HoverScaleCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`rounded-lg border border-brand-off-white bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
