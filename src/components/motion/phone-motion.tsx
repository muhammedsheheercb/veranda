"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { prefersReducedMotion } from "./use-scroll-frame";

const ENTRANCES = [
  [".room-photo, .shore-photo, .dish-arch", "zoom"],
  [".columns-1 figure > div", "tilt"],
  [".concept-plate img", "spin"],
  [
    ".dish-track li > h3, .dish-track li > p, .dish-track li > div:not(.dish-arch)",
    "up",
  ],
  [
    ".concept-words > p:not(.fill), #visit address, .room-night figcaption, .shore-frame + figcaption",
    "up",
  ],
  [".concept-words .cta, #visit a.cta", "pop"],
  ["footer .grid > div, footer nav a", "sides"],
  ["footer .border-t a, footer > div > p", "up"],
] as const;

/** Phone-only entrances for elements that sit still on larger screens. */
export function PhoneMotion() {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new route brings new elements
  useEffect(() => {
    if (
      !window.matchMedia("(max-width: 767px)").matches ||
      prefersReducedMotion()
    )
      return;

    const timers: number[] = [];
    const pending = new Map<Element, string[]>();
    const settle = (el: Element) => {
      el.classList.remove("pm", "pm-go", ...(pending.get(el) ?? []));
      pending.delete(el);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.add("pm-go");
          timers.push(window.setTimeout(() => settle(target), 1500));
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    for (const [selector, kind] of ENTRANCES) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el, index) => {
        if (
          pending.has(el) ||
          el.getBoundingClientRect().top < window.innerHeight
        )
          return;
        const odd = index % 2 === 1;
        const classes = [
          `pm-${kind === "sides" ? (odd ? "right" : "left") : kind}`,
        ];
        if (kind === "tilt" && odd) classes.push("pm-tilt-back");
        el.style.setProperty("--pm-delay", `${(index % 3) * 90}ms`);
        el.classList.add("pm", ...classes);
        pending.set(el, classes);
        observer.observe(el);
      });
    }

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
      for (const el of [...pending.keys()]) settle(el);
    };
  }, [pathname]);

  return null;
}
