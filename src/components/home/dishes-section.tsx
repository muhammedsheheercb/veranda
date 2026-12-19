import { SectionHeading } from "@/components/ui/section-heading";
import { SiteLink } from "@/components/ui/site-link";
import { dishes } from "@/lib/content";
import { links } from "@/lib/site";
import { DishSlider } from "./dish-slider";

export function DishesSection() {
  return (
    <section className="glow overflow-hidden py-20 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <DishSlider
          dishes={dishes}
          heading={
            <SectionHeading
              eyebrow="From the menu"
              line="A taste to"
              script="begin"
            />
          }
          link={
            <SiteLink
              href={links.menu}
              className="inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[.22em]"
            >
              <span className="border-b border-neon/50 pb-1">
                View full menu
              </span>
              <span aria-hidden="true">→</span>
            </SiteLink>
          }
        />
      </div>
    </section>
  );
}
