"use client";

import { MotionConfig } from "motion/react";

// Wraps the whole site. reducedMotion="user" turns animations off for
// visitors who have "Reduce motion" enabled in their system settings.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
