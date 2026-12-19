"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  clamp01,
  prefersReducedMotion,
  useScrollFrame,
} from "@/components/motion/use-scroll-frame";

/** Lights a paragraph letter by letter as it scrolls through the viewport. */
export function ScrollFill({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  const lit = useRef(0);

  const update = useCallback(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const letters = el.getElementsByTagName("i");
    const { top, height } = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const next = Math.round(
      clamp01((0.85 * vh - top) / (0.25 * vh + height)) * letters.length,
    );
    for (let i = lit.current; i < next; i++) letters[i]?.classList.add("on");
    for (let i = next; i < lit.current; i++) letters[i]?.classList.remove("on");
    lit.current = next;
  }, []);
  useScrollFrame(update);

  useEffect(() => {
    if (!prefersReducedMotion()) root.current?.classList.add("armed");
  }, []);

  return (
    <p ref={root} className="fill">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed copy, words repeat
          <span key={w}>
            <span className="whitespace-nowrap">
              {[...word].map((letter, l) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed copy, letters repeat
                <i key={l}>{letter}</i>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </p>
  );
}
