import Image from "next/image";
import { Walk } from "@/components/motion/walk";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/lib/content";
import { Bougainvillea } from "./bougainvillea";

/** left %, delay s, duration s */
const PETALS = [
  [6, 0, 10],
  [19, -1.7, 13],
  [33, -3.4, 16],
  [47, -5.1, 10],
  [61, -6.8, 13],
  [76, -8.5, 16],
  [90, -10.2, 10],
] as const;

const gate = (
  <Bougainvillea
    name="bougainvillea"
    alt="A wrought-iron gate in a sandstone arch under pink bougainvillea"
    className="bougainvillea"
  />
);

export function ShoreSection() {
  return (
    <Walk as="section" className="walk shorewalk">
      <div className="walk-pin">
        <Bougainvillea
          name="bougainvillea-hang"
          alt=""
          className="bougainvillea-hang"
        />
        <div aria-hidden="true">
          {PETALS.map(([left, delay, duration]) => (
            <i
              key={left}
              className="petal"
              style={{
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          ))}
        </div>
        <div className="shore-stage">
          {gate}
          <div aria-hidden="true" className="shore-blur" />
          <div className="shore-window">
            <div data-walk-track className="walk-track">
              <div className="shore-gate-slide w-[92vw] shrink-0 snap-center self-center md:hidden">
                {gate}
              </div>
              <div className="w-[85vw] shrink-0 snap-center self-center md:w-[34rem]">
                <SectionHeading
                  eyebrow="Syria & Lebanon"
                  line="Two kitchens,"
                  script="one table"
                />
                <p className="mt-4 max-w-[34ch] text-mist md:mt-6 md:text-lg">
                  Syrian, Lebanese and Mediterranean cooking, one course at a
                  time, all of it served at your table.
                </p>
                <p className="mt-5 flex items-center gap-4 text-xs uppercase tracking-[.22em] text-neon md:mt-8">
                  <span aria-hidden="true" className="h-px w-12 bg-neon/50" />
                  Keep scrolling, we’ll take you round
                </p>
              </div>
              <ol className="contents">
                {courses.map((course, i) => (
                  <li
                    key={course.title}
                    className={`w-[72vw] shrink-0 snap-center self-center md:w-[24rem] ${i % 2 ? "shore-low" : ""}`}
                  >
                    <figure>
                      <div className="shore-frame">
                        <div className="shore-photo relative overflow-hidden rounded-t-full">
                          <Image
                            src={course.image}
                            alt={course.alt}
                            fill
                            sizes="(min-width: 768px) 360px, 66vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <figcaption className="mt-4 px-3">
                        <p className="flex items-baseline gap-3 text-xs uppercase tracking-[.22em] text-neon">
                          <span className="font-sign text-2xl normal-case tracking-normal">
                            0{i + 1}
                          </span>
                          {course.kicker}
                        </p>
                        <p className="mt-1 font-display text-4xl uppercase leading-none md:text-5xl">
                          {course.title}
                        </p>
                        <p className="mt-2 max-w-[28ch] text-sm text-mist md:text-base">
                          {course.note}
                        </p>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
              <div aria-hidden="true" className="w-[6vw] shrink-0" />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="walk-rail shore-rail">
          <span>Cold mezze</span>
          <i>
            <b />
          </i>
          <span>Sweets</span>
        </div>
      </div>
    </Walk>
  );
}
