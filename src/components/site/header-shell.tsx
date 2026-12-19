"use client";

import { type ReactNode, useCallback, useRef } from "react";
import { useScrollFrame } from "@/components/motion/use-scroll-frame";

export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const update = useCallback(() => {
    ref.current?.toggleAttribute("data-solid", window.scrollY > 24);
  }, []);
  useScrollFrame(update);

  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-20 px-3 pt-2 md:pt-3">
      {children}
    </header>
  );
}
