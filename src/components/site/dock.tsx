"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { links } from "@/lib/site";

/** The phone action bar steps aside on the booking route. */
export function Dock({ children }: { children: ReactNode }) {
  return usePathname().startsWith(links.book) ? null : children;
}
