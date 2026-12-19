"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { Pin } from "@/components/motion/pin";
import { prefersReducedMotion } from "@/components/motion/use-scroll-frame";

/** Measures the resting film frame so the styles can grow it to fill the screen. */
export function HeroRun({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = root.current?.querySelector<HTMLElement>(".hero");
    const stage = hero?.querySelector<HTMLElement>(".hero-stage");
    if (!hero || !stage || prefersReducedMotion()) return;

    const measure = () => {
      const styles = getComputedStyle(stage);
      const paddingTop = Number.parseFloat(styles.paddingTop);
      const height =
        stage.clientHeight -
        paddingTop -
        Number.parseFloat(styles.paddingBottom);
      const width =
        window.innerWidth >= 768
          ? Math.min(stage.clientWidth, (16 / 9) * height)
          : stage.clientWidth;
      const set = (name: string, value: number) =>
        hero.style.setProperty(name, `${value.toFixed(1)}px`);
      set("--fx", (hero.clientWidth - width) / 2);
      set("--fy", stage.offsetTop + paddingTop);
      set("--fw", width);
      set("--fh", height);
      hero.dataset.sized = "";
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <Pin ref={root} className="hero-run">
      {children}
    </Pin>
  );
}
