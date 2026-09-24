"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ReactNode } from "react";

export function HoverLiftCard({
  href,
  children,
  className,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  const card = (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`h-full rounded-lg border border-brand-off-white bg-white p-6 shadow-sm transition-shadow hover:shadow-lg ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );

  if (!href) return card;

  return (
    <Link href={href} className="block h-full">
      {card}
    </Link>
  );
}
