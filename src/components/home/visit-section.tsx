import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getOpeningStatus, openingHours } from "@/lib/opening-hours";
import { links, site } from "@/lib/site";

export function VisitSection() {
  const status = getOpeningStatus();

  return (
    <section
      id="visit"
      className="mx-auto grid max-w-[1200px] gap-10 px-5 py-20 md:grid-cols-2 md:gap-20 md:px-8 md:py-32"
    >
      <div>
        <SectionHeading eyebrow="Visit" line="Find us in" script="Sale" />
        <address className="mt-6 max-w-[24ch] text-xl not-italic md:text-2xl">
          {site.address}
        </address>
        <div className="mt-8 grid gap-6 sm:flex sm:flex-wrap">
          <Button asChild>
            <a href={links.directions} target="_blank" rel="noopener">
              Get directions
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={links.reviews} target="_blank" rel="noopener">
              Read our Google reviews
            </a>
          </Button>
        </div>
      </div>
      <Reveal>
        <div className="rise-in rounded-3xl bg-night-2 p-6 text-linen md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl">Opening hours</h3>
            <p className="text-sm font-medium">{status.label}</p>
          </div>
          <dl className="mt-4">
            {openingHours.map(({ day, hours }) => {
              const isToday = day === status.today;
              return (
                <div
                  key={day}
                  className={`flex justify-between rounded-lg px-3 py-2.5 ${isToday ? "bg-linen text-night" : "border-b border-linen/15"}`}
                >
                  <dt>
                    {day}
                    {isToday && <span className="sr-only"> (today)</span>}
                  </dt>
                  <dd className="tabular-nums">{hours}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
