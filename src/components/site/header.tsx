import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/site-link";
import { links } from "@/lib/site";
import { HeaderShell } from "./header-shell";

export function Header() {
  return (
    <HeaderShell>
      <div className="nav-pill mx-auto grid max-w-[42rem] grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full p-1.5">
        <SiteLink
          href={links.menu}
          className="flex min-h-11 items-center gap-2 rounded-full px-3 text-sm uppercase tracking-[0.14em] md:px-6 justify-self-start text-linen"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 22 10"
            className="w-5 fill-none stroke-current"
          >
            <path d="M1 3q5-4 10 0t10 0M1 8q5-4 10 0t10 0" />
          </svg>
          Menu
        </SiteLink>
        <SiteLink
          href={links.home}
          className="header-logo flex min-h-11 items-center justify-center"
        >
          {/* biome-ignore lint/performance/noImgElement: already a 27 kB WebP drawn at native size */}
          <img
            src="/images/veranda-neon-header.webp"
            alt="Veranda"
            width={115}
            height={60}
          />
        </SiteLink>
        <nav className="flex items-center gap-2 justify-self-end">
          <SiteLink
            href={links.visit}
            className="hidden min-h-11 items-center px-3 text-sm uppercase tracking-[0.14em] md:flex"
          >
            Visit
          </SiteLink>
          <Button asChild size="sm" className="header-book min-h-11">
            <SiteLink href={links.book}>Book</SiteLink>
          </Button>
        </nav>
      </div>
    </HeaderShell>
  );
}
