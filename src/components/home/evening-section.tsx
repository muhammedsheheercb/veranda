import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { eveningTiles } from "@/lib/content";

export function EveningSection() {
  return (
    <section className="bg-night py-20 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading
          eyebrow="Under the lights"
          line="An evening"
          script="with us"
        />
        <ul className="mt-12 columns-1 gap-4 md:mt-16 md:columns-3 md:gap-10">
          {eveningTiles.map((tile, i) => (
            <Reveal
              as="li"
              key={tile.caption}
              className="mb-8 break-inside-avoid md:mb-12"
            >
              <figure
                className="rise-in"
                style={{ "--d": `${(i % 3) * 120}ms` } as CSSProperties}
              >
                <div className={`group relative overflow-hidden ${tile.shape}`}>
                  {"sign" in tile ? (
                    <p className="neon-tile absolute inset-0 grid place-items-center px-3 text-center">
                      <span className="sign text-4xl leading-tight md:text-6xl">
                        {tile.sign}
                      </span>
                    </p>
                  ) : (
                    <Image
                      src={tile.image}
                      alt={tile.alt}
                      fill
                      sizes="(min-width: 768px) 370px, 92vw"
                      className="object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-105"
                    />
                  )}
                </div>
                <figcaption className="mt-3 flex items-center gap-2 text-[.65rem] uppercase tracking-[.2em] text-mist md:text-xs">
                  <span className="h-px w-4 shrink-0 bg-neon" />
                  {tile.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
