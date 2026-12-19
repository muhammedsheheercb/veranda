"use client";

import {
  type ReactNode,
  type Ref,
  useCallback,
  useImperativeHandle,
  useRef,
} from "react";
import {
  clamp01,
  prefersReducedMotion,
  useScrollFrame,
} from "./use-scroll-frame";

type PinProps = {
  as?: "div" | "section";
  steps?: number;
  className: string;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
};

/**
 * Publishes scroll progress through a tall section as `--p` and marks the
 * `[data-i]` descendants of the current step with `on`, earlier ones with `past`.
 */
export function Pin({
  as: Tag = "div",
  steps = 1,
  className,
  children,
  ref,
}: PinProps) {
  const root = useRef<HTMLDivElement>(null);
  const active = useRef(-1);
  useImperativeHandle(ref, () => root.current as HTMLDivElement);

  const update = useCallback(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const { top, height } = el.getBoundingClientRect();
    const distance = height - window.innerHeight;
    const progress = distance > 0 ? clamp01(-top / distance) : 0;
    el.style.setProperty("--p", progress.toFixed(3));

    const step = Math.min(steps - 1, Math.floor(progress * steps));
    if (step === active.current) return;
    active.current = step;
    for (const item of el.querySelectorAll<HTMLElement>("[data-i]")) {
      const index = Number(item.dataset.i);
      item.classList.toggle("on", index === step);
      item.classList.toggle("past", index < step);
    }
  }, [steps]);
  useScrollFrame(update);

  return (
    <Tag ref={root} data-pin data-steps={steps} className={className}>
      {children}
    </Tag>
  );
}
