"use client";

import { useEffect } from "react";

const GIVE_UP_MS = 2000;
const TAKEOVERS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Arriving on a homepage section from elsewhere: the scroll-driven sections above it gain their
 * height after the browser has jumped, so hold the target until the layout settles or the
 * visitor takes over.
 */
export function ArriveAtHash() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;

    const align = () => target.scrollIntoView({ behavior: "instant" });
    const observer = new ResizeObserver(align);
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      for (const type of TAKEOVERS) window.removeEventListener(type, stop);
    };
    const timer = window.setTimeout(stop, GIVE_UP_MS);
    for (const type of TAKEOVERS)
      window.addEventListener(type, stop, { passive: true });
    observer.observe(document.body);
    return stop;
  }, []);

  return null;
}
