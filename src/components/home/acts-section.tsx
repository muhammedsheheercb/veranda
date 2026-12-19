import Image from "next/image";
import { Pin } from "@/components/motion/pin";
import { Button } from "@/components/ui/button";
import { SiteLink } from "@/components/ui/site-link";
import { acts } from "@/lib/content";
import { links } from "@/lib/site";

const pad = (n: number) => `0${n}`;

function Postmark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 170 110"
      fill="none"
      className="stroke-neon text-neon acts-stamp"
    >
      <circle cx="55" cy="55" r="52" strokeWidth="1.5" />
      <circle cx="55" cy="55" r="34" />
      <path id="postmark-ring" d="M55 12a43 43 0 1 1-.1 0" />
      <text
        className="fill-neon stroke-none text-[11px] uppercase"
        letterSpacing="3"
      >
        <textPath href="#postmark-ring" textLength="262">
          Veranda · Mediterranean · Sale ·
        </textPath>
      </text>
      <text
        x="55"
        y="62"
        textAnchor="middle"
        className="fill-neon stroke-none font-sign text-[26px]"
      >
        Sale
      </text>
      {[34, 46, 58, 70].map((y) => (
        <path key={y} d={`M96 ${y}q9-7 18 0t18 0t18 0t18 0`} />
      ))}
    </svg>
  );
}

export function ActsSection() {
  return (
    <Pin as="section" steps={acts.length} className="acts glow">
      <div className="acts-pin">
        <p className="eyebrow acts-eyebrow">
          <span className="h-px w-10 bg-neon" />A meal in three acts
        </p>
        <div className="acts-stage">
          {acts.map((act, i) => (
            <article key={act.name} data-i={i} className="act">
              <p aria-hidden="true" className="act-ghost font-display">
                {act.name}
              </p>
              <div className="act-words">
                <p className="flex items-baseline gap-3">
                  <span className="act-num font-display">{pad(i + 1)}</span>
                  <span className="text-xs tracking-[.2em] text-mist">
                    / {pad(acts.length)}
                  </span>
                </p>
                <h2 className="act-name font-display">{act.name}</h2>
                <p className="act-note">{act.note}</p>
                <Button asChild variant="outline" className="act-link">
                  <SiteLink href={links.menu}>See the menu</SiteLink>
                </Button>
              </div>
              <figure className="act-card">
                <Image
                  src={act.image}
                  alt={act.alt}
                  fill
                  sizes="(min-width: 768px) 460px, 86vw"
                  className="object-cover"
                />
                <figcaption>
                  <span className="font-sign text-5xl leading-none text-white">
                    {act.caption}
                  </span>
                  <span className="rounded-full bg-neon px-3 py-1 text-xs font-medium tabular-nums text-night">
                    {pad(i + 1)} / {pad(acts.length)}
                  </span>
                </figcaption>
              </figure>
            </article>
          ))}
          <Postmark />
        </div>
        <ol aria-hidden="true" className="acts-tabs">
          {acts.map((act, i) => (
            <li key={act.name} data-i={i}>
              <i />
              <span>{act.name}</span>
              <span>{pad(i + 1)}</span>
            </li>
          ))}
        </ol>
      </div>
    </Pin>
  );
}
