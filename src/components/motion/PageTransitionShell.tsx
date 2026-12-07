"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface PageTransitionShellProps {
  children: ReactNode;
}

/**
 * Refined route-entry transition mounted via `src/app/template.tsx`.
 * Remounts automatically on route navigation without blocking SSR or static prerendering.
 */
export function PageTransitionShell({ children }: PageTransitionShellProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.98, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
