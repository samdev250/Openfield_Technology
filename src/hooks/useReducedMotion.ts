"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Returns true whenever the user prefers reduced motion.
 */
export function usePrefersReducedMotion(): boolean {
  const motionPreference = useMotionReducedMotion();
  const mediaQueryPreference = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return Boolean(motionPreference || mediaQueryPreference);
}
