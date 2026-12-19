"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type HashLinkProps = ComponentProps<"a"> & { href: `/#${string}` };

/** Link to a homepage section that scrolls there on every click, even if the hash is unchanged. */
export function HashLink({ href, ...props }: HashLinkProps) {
  const onHome = usePathname() === "/";

  const jump = (event: MouseEvent<HTMLAnchorElement>) => {
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const section = document.getElementById(href.slice(2));
    if (!onHome || newTab || !section) return;
    event.preventDefault();
    if (window.location.hash !== href.slice(1))
      window.history.pushState(null, "", href);
    section.scrollIntoView({ behavior: "instant" });
  };

  return <Link href={href} onClick={jump} {...props} />;
}
