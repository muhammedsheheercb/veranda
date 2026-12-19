import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { conceptText } from "@/lib/content";
import { links } from "@/lib/site";
import { ScrollFill } from "./scroll-fill";

export function ConceptSection() {
  return (
    <section className="concept">
      <div className="concept-in">
        <Reveal className="concept-art">
          <div className="concept-arch rise-in">
            <Image
              src="/images/food/falafel-table.jpg"
              alt="Falafel, flatbread, salads and grilled vegetables on a wooden table"
              fill
              sizes="(min-width: 768px) 440px, 76vw"
              className="object-cover"
            />
          </div>
          <div
            className="concept-plate rise-in"
            style={{ "--d": "250ms" } as CSSProperties}
          >
            <Image
              src="/images/food/cold-mezze.jpg"
              alt="A spread of cold mezze plates"
              fill
              sizes="(min-width: 768px) 300px, 48vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div className="concept-words">
          <SectionHeading
            eyebrow="Our concept"
            line="Simple and"
            script="elegant"
          />
          <ScrollFill text={conceptText} />
          <Button asChild className="mt-8">
            <SiteLink href={links.book}>Book a table</SiteLink>
          </Button>
        </div>
      </div>
    </section>
  );
}
