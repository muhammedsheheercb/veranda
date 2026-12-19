import Image from "next/image";
import { Walk } from "@/components/motion/walk";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { roomStops } from "@/lib/content";
import { links } from "@/lib/site";
import { RoomLight } from "./room-light";

const specks = Array.from({ length: 48 }, (_, i) => ({
  left: `${(3 + i * 37) % 99}%`,
  top: `${(7 + i * 61) % 97}%`,
  width: 2 + (i % 3),
  height: 2 + (i % 3),
  animationDuration: `${Number((7 + (i % 5) * 1.4).toFixed(1))}s`,
  animationDelay: `${-((i * 3.625) % 12.125)}s`,
}));

export function RoomSection() {
  return (
    <section className="room-night relative overflow-x-clip pt-20 md:pt-32">
      <div aria-hidden="true" className="room-air">
        <div>
          {specks.map((style) => (
            <i key={`${style.left}-${style.top}`} style={style} />
          ))}
          <span className="room-halo" />
          <RoomLight />
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading eyebrow="The room" line="Step" script="inside" />
      </div>
      <Walk className="walk">
        <div className="walk-pin">
          <ul data-walk-track className="walk-track">
            {roomStops.map((stop, i) => (
              <li key={stop.title} className="shrink-0 snap-center">
                <figure>
                  <div className={`room-frame ${stop.frame}`}>
                    <div className="room-photo relative size-full overflow-hidden rounded-t-full">
                      <Image
                        src={stop.image}
                        alt={stop.alt}
                        fill
                        sizes={stop.sizes ?? "(min-width: 768px) 560px, 90vw"}
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-4 flex max-w-[70vw] items-baseline gap-4 md:max-w-[24rem]">
                    <span className="text-xs tracking-[.2em] text-neon">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-sign text-4xl leading-none">
                        {stop.title}
                      </span>
                      <span className="mt-1 block text-sm text-mist">
                        {stop.note}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
            <li className="w-[70vw] shrink-0 snap-center self-center md:w-[20rem]">
              <p className="font-display text-5xl uppercase leading-[.95]">
                Hungry yet?
              </p>
              <Button asChild className="mt-6">
                <SiteLink href={links.menu}>See the menu</SiteLink>
              </Button>
            </li>
          </ul>
          <div aria-hidden="true" className="walk-rail">
            <span>01</span>
            <i>
              <b />
            </i>
            <span>0{roomStops.length}</span>
          </div>
        </div>
      </Walk>
    </section>
  );
}
