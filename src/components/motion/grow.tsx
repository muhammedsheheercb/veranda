"use client";

import { type ReactNode, useCallback, useRef } from "react";
import {
  clamp01,
  prefersReducedMotion,
  useScrollFrame,
} from "./use-scroll-frame";

/** Publishes how far a section has risen into the viewport as `--p`. */
export function Grow({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  const update = useCallback(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const vh = window.innerHeight;
    const progress = clamp01(
      (vh - el.getBoundingClientRect().top) / (0.85 * vh),
    );
    el.style.setProperty("--p", progress.toFixed(3));
  }, []);
  useScrollFrame(update);

  return (
    <section ref={root} data-grow className={className}>
      {children}
    </section>
  );
}
