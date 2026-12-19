import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/site-link";
import { getOpeningStatus } from "@/lib/opening-hours";
import { links } from "@/lib/site";
import { Bougainvillea } from "./bougainvillea";
import { HeroFilm } from "./hero-film";
import { HeroRun } from "./hero-run";

/** left %, top %, duration s, delay s */
const PETALS = [
  [2, 8, 9, 0],
  [90, 6, 11, -3],
  [12, 22, 12, -7],
  [78, 14, 8, -5],
  [30, 4, 13, -2],
  [64, 28, 10, -8],
  [4, 45, 11, -4],
  [86, 38, 12, -10],
  [48, 10, 14, -11],
  [20, 60, 10, -1],
  [72, 55, 13, -6],
  [95, 22, 9, -7],
] as const;

const delay = (ms: number) =>
  ({ "--d": `${ms}ms`, animationDelay: `${ms}ms` }) as CSSProperties;

export function Hero() {
  const status = getOpeningStatus();

  return (
    <HeroRun>
      <section className="hero">
        <div aria-hidden="true" className="hero-petals">
          {PETALS.map(([left, top, duration, offset]) => (
            <i
              key={`${left}-${top}`}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                animationDuration: `${duration}s`,
                animationDelay: `${offset}s`,
              }}
            />
          ))}
        </div>
        {["left", "right"].map((side) => (
          <div
            key={side}
            aria-hidden="true"
            className={`hero-flowers hero-flowers-${side}`}
          >
            <Bougainvillea
              name="bougainvillea-hang"
              alt=""
              className="size-full"
              power={2.4}
            />
          </div>
        ))}
        <div className="hero-head">
          <p className="eyebrow hero-fade hero-kicker" style={delay(200)}>
            Syrian, Lebanese &amp; Mediterranean cuisine
          </p>
          <h1 className="hero-title font-display">
            <span className="line hero-line">
              <span style={delay(300)}>From the Levant</span>
            </span>
            <span className="line hero-line">
              <span style={delay(430)}>to the heart of</span>
            </span>
            <span className="script hero-fade" style={delay(900)}>
              Sale
            </span>
          </h1>
        </div>
        <div className="hero-stage">
          <div className="hero-frame hero-fade" style={delay(700)}>
            <div className="relative size-full overflow-hidden rounded-[1.6rem] md:rounded-[2.2rem]">
              <HeroFilm />
            </div>
          </div>
        </div>
        <div className="hero-foot hero-fade" style={delay(1000)}>
          <p className="hero-status">
            <span
              className={`size-2 rounded-full ${status.open ? "bg-emerald-400" : "bg-mist/60"}`}
            />
            {status.label}
          </p>
          <div className="hero-actions">
            <Button asChild variant="outline">
              <SiteLink href={links.menu}>See the menu</SiteLink>
            </Button>
            <Button asChild>
              <SiteLink href={links.book}>Book a table</SiteLink>
            </Button>
          </div>
        </div>
      </section>
    </HeroRun>
  );
}
