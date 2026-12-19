"use client";

import { type LenisRef, ReactLenis } from "lenis/react";
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "./use-scroll-frame";

/** Events after which the browser or router may move the page itself. */
const TAKEOVERS = ["click", "focusin", "popstate"] as const;

/** Enables the animated styles (`html.motion`) and Lenis unless reduced motion is requested. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [smooth, setSmooth] = useState(false);
  const lenis = useRef<LenisRef>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("motion");
    setSmooth(true);
  }, []);

  // Leftover wheel momentum would otherwise drag the page back from an anchor jump.
  useEffect(() => {
    const dropMomentum = () => lenis.current?.lenis?.reset();
    for (const type of TAKEOVERS)
      window.addEventListener(type, dropMomentum, { capture: true });
    return () => {
      for (const type of TAKEOVERS)
        window.removeEventListener(type, dropMomentum, { capture: true });
    };
  }, []);

  return (
    <>
      {smooth && <ReactLenis root ref={lenis} />}
      {children}
    </>
  );
}
