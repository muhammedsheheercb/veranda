import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Bougainvillea } from "@/components/home/bougainvillea";
import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/site-link";
import { links } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found · Veranda" };

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function NotFound() {
  return (
    <main className="lost glow">
      {["left", "right"].map((side) => (
        <div
          key={side}
          aria-hidden="true"
          className={`lost-flowers lost-flowers-${side}`}
        >
          <Bougainvillea
            name="bougainvillea-hang"
            alt=""
            className="size-full"
            power={2.4}
          />
        </div>
      ))}
      <div aria-hidden="true" className="chandelier lost-light">
        <Image
          src="/images/chandelier.webp"
          alt=""
          width={900}
          height={837}
          sizes="(min-width: 768px) 300px, 200px"
          className="h-auto w-full"
        />
      </div>
      <div className="lost-words">
        <p className="eyebrow hero-fade hero-kicker" style={delay(200)}>
          Error 404
        </p>
        <h1 className="lost-title font-display">
          <span className="line hero-line">
            <span style={delay(300)}>The lights are off</span>
          </span>
          <span className="script hero-fade" style={delay(800)}>
            on this page
          </span>
        </h1>
        <p className="lost-note hero-fade" style={delay(900)}>
          This page could not be found. Our front door is still open, so come
          back in.
        </p>
        <div className="lost-actions hero-fade" style={delay(1000)}>
          <Button asChild>
            <SiteLink href={links.home}>Back to home</SiteLink>
          </Button>
          <Button asChild variant="outline">
            <SiteLink href={links.visit}>Find us</SiteLink>
          </Button>
        </div>
      </div>
    </main>
  );
}
