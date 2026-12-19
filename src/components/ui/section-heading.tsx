import { Reveal } from "@/components/motion/reveal";

export function Star({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path d="M12 0l3 8.5L24 12l-9 3.5L12 24l-3-8.5L0 12l9-3.500Z" />
    </svg>
  );
}

type SectionHeadingProps = { eyebrow: string; line: string; script: string };

export function SectionHeading({ eyebrow, line, script }: SectionHeadingProps) {
  return (
    <Reveal>
      <p className="eyebrow">
        <Star className="star size-4 fill-neon" />
        {eyebrow}
        <span className="rule h-px w-14 bg-neon/60" />
      </p>
      <h2 className="mt-4 font-display text-6xl leading-[.9] md:text-8xl">
        <span className="line">
          <span>{line}</span>
        </span>
        <span className="script write ml-8 text-[4.25rem] md:ml-16 md:text-8xl">
          {script}
        </span>
      </h2>
    </Reveal>
  );
}
