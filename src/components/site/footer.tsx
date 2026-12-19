import { Reveal } from "@/components/motion/reveal";
import { SiteLink } from "@/components/ui/site-link";
import { getOpeningStatus, HOURS_LABEL } from "@/lib/opening-hours";
import { links, site } from "@/lib/site";

const LABEL = "text-[.7rem] uppercase tracking-[.3em] text-mist";
const SMALL_LINK =
  "flex min-h-11 min-w-11 items-center text-xs uppercase tracking-[.18em] text-mist underline-offset-4 hover:underline";

const explore = [
  { href: links.home, label: "Home" },
  { href: links.menu, label: "Menu" },
  { href: links.visit, label: "Visit" },
  { href: links.book, label: "Book a table" },
];

const social = [
  { href: links.instagram, label: "Instagram" },
  { href: links.facebook, label: "Facebook" },
  { href: links.reviews, label: "Google reviews" },
];

export function Footer() {
  const status = getOpeningStatus();

  return (
    <footer className="overflow-hidden pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-sm md:pb-0">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 md:px-8 md:pt-20">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-4xl md:text-5xl">{site.name}</p>
            <p className={`${LABEL} mt-3`}>{site.tagline}</p>
            <p className="mt-5 text-base md:max-w-[22ch]">{site.address}</p>
          </div>
          <div>
            <p className={LABEL}>Today</p>
            <p className="mt-3 font-display text-2xl tabular-nums md:text-4xl">
              {HOURS_LABEL}
            </p>
            <p className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[.16em]">
              <span
                aria-hidden="true"
                className="live-dot size-2.5 shrink-0 rounded-full bg-neon"
              />
              {status.label}
            </p>
            <SiteLink href={links.visit} className={`${SMALL_LINK} mt-3`}>
              All opening hours
            </SiteLink>
          </div>
          <nav aria-label="Footer">
            <p className={LABEL}>Explore</p>
            <div className="mt-2">
              {explore.map(({ href, label }) => (
                <SiteLink
                  key={label}
                  href={href}
                  className="flex min-h-11 w-fit min-w-11 items-center font-display text-2xl"
                >
                  {label}
                </SiteLink>
              ))}
            </div>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 border-t border-neon/20 pt-3 md:mt-16">
          {social.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              className={SMALL_LINK}
            >
              {label}
            </a>
          ))}
        </div>
        <Reveal hidden className="wordmark pt-12 md:pt-20">
          {/* biome-ignore lint/performance/noImgElement: pre-sized WebP, bled past its box by CSS */}
          <img
            src="/images/veranda-neon.webp"
            alt=""
            width={1438}
            height={682}
            loading="lazy"
            decoding="async"
            className="neon-mark"
          />
        </Reveal>
        <p className="py-8 text-center text-sm uppercase tracking-[.3em] text-mist md:text-2xl">
          {site.tagline}
        </p>
      </div>
    </footer>
  );
}
