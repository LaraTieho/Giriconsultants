"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Respects prefers-reduced-motion automatically across every animation in
// the tree — see /docs/brand-guide.md tone-of-voice notes: this is a
// government/donor-facing consultancy site, not a consumer brand, so motion
// stays subtle and is the first thing to defer to user OS preference.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
