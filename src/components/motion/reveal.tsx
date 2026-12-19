"use client";

import { useInView } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
  hidden?: boolean;
};

/** Adds `in` the first time the element enters the viewport; the styles hold the choreography. */
export function Reveal({
  as: Tag = "div",
  className,
  children,
  hidden,
}: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  return (
    <Tag
      ref={ref}
      data-reveal
      aria-hidden={hidden}
      className={cn(className, inView && "in") || undefined}
    >
      {children}
    </Tag>
  );
}
