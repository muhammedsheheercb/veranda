"use client";

import {
  type FocusEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { prefersReducedMotion, useScrollFrame } from "./use-scroll-frame";

type WalkProps = {
  as?: "div" | "section";
  className: string;
  children: ReactNode;
};

/**
 * Turns vertical scroll into a horizontal walk along `[data-walk-track]`.
 * The first child is the sticky pin; the section grows by the track's overflow.
 */
export function Walk({ as: Tag = "div", className, children }: WalkProps) {
  const root = useRef<HTMLDivElement>(null);

  const update = useCallback(() => {
    const el = root.current;
    const pin = el?.firstElementChild as HTMLElement | null | undefined;
    const track = el?.querySelector<HTMLElement>("[data-walk-track]");
    if (!el || !pin || !track?.parentElement || prefersReducedMotion()) return;

    const distance = Math.max(
      0,
      track.scrollWidth - track.parentElement.clientWidth,
    );
    const height = `${distance + pin.offsetHeight}px`;
    if (el.style.height !== height) el.style.height = height;

    const walked = Math.min(
      distance,
      Math.max(0, -el.getBoundingClientRect().top),
    );
    track.style.transform = `translate3d(${-walked}px, 0, 0)`;
    el.style.setProperty(
      "--p",
      distance ? (walked / distance).toFixed(3) : "0",
    );
  }, []);
  useScrollFrame(update);

  useEffect(() => {
    const track = root.current?.querySelector("[data-walk-track]");
    if (!track) return;
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [update]);

  // Keyboard users jump to the end of the walk so the focused link is on screen.
  const showFocusedLink = (event: FocusEvent<HTMLElement>) => {
    if (prefersReducedMotion() || !event.target.matches("a:focus-visible"))
      return;
    const { bottom } = event.currentTarget.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + bottom - window.innerHeight });
  };

  return (
    <Tag ref={root} data-walk onFocus={showFocusedLink} className={className}>
      {children}
    </Tag>
  );
}
