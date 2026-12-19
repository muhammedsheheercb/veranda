import Image from "next/image";
import type { CSSProperties } from "react";
import { Pin } from "@/components/motion/pin";
import { Reveal } from "@/components/motion/reveal";
import { Star } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { tasteCards, tasteWords } from "@/lib/content";
import { links } from "@/lib/site";

export function TasteSection() {
  return (
    <section className="taste">
      <div className="taste-dome">
        <div aria-hidden="true" className="taste-crown">
          {["left", "right"].map((side) => (
            <Image
              key={side}
              src="/images/bougainvillea-hang.webp"
              alt=""
              width={900}
              height={799}
              sizes="192px"
            />
          ))}
        </div>
        <Reveal>
          <h2 className="font-display">
            <span className="line">
              <span>A taste of</span>
            </span>
            <span className="script write">the table</span>
          </h2>
        </Reveal>
      </div>
      <Pin className="taste-run">
        <div className="taste-stage">
          <ul className="contents">
            {tasteCards.map((card, i) => (
              <li key={card.caption} className={`taste-card taste-card-${i}`}>
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 768px) 320px, 48vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption>{card.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="taste-words">
            <p className="taste-line">
              {tasteWords.map((word, i) => (
                <span key={word} style={{ "--i": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </p>
            <p className="taste-body">
              Hot and cold mezze, grilled skewers, slow-cooked casseroles and
              freshly baked bread.
            </p>
            <p className="taste-also">
              Also on the table · Fish from the grill and sweets to finish
            </p>
            <SiteLink href={links.book} className="taste-button">
              <Star />
              Book a table
              <span aria-hidden="true">→</span>
            </SiteLink>
          </div>
        </div>
      </Pin>
    </section>
  );
}
