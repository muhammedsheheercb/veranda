"use client";

import {
  cancelFrame,
  frame,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useEffect } from "react";

/**
 * Runs `update` once on mount and then, batched into Framer Motion's frame loop,
 * whenever the page scrolls or the window resizes. `update` must be stable.
 */
export function useScrollFrame(update: () => void) {
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", update);

  useEffect(() => {
    const schedule = () => frame.update(update);
    update();
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("resize", schedule);
      cancelFrame(update);
    };
  }, [update]);
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
