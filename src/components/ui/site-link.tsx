import { Link as TransitionLink } from "next-view-transitions";
import type { ComponentProps } from "react";
import { links } from "@/lib/site";
import { HashLink } from "./hash-link";

const NOT_BUILT: string[] = [links.menu, links.book];

const isHash = (href: string): href is `/#${string}` => href.startsWith("/#");

/**
 * Internal link with view transitions. Hash links scroll to their
 * homepage section, and routes that only exist as a 404 are not prefetched.
 */
export function SiteLink({
  href,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  if (isHash(href)) return <HashLink href={href} {...props} />;
  return (
    <TransitionLink
      href={href}
      prefetch={NOT_BUILT.includes(href) ? false : undefined}
      {...props}
    />
  );
}
