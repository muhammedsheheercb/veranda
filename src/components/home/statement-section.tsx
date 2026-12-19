import Image from "next/image";
import type { CSSProperties } from "react";
import { Grow } from "@/components/motion/grow";
import { statementWords } from "@/lib/content";

export function StatementSection() {
  return (
    <Grow className="statement-night relative flex h-svh min-h-[36rem] flex-col items-center overflow-hidden pb-24">
      <Image
        src="/images/full-house.jpg"
        alt="The dining room full of guests in the evening"
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(7_13_34/.7),var(--color-night))]" />
      <div
        aria-hidden="true"
        className="chandelier relative w-[min(82vw,430px,46svh)] shrink-0"
      >
        <span className="chandelier-glow" />
        <Image
          src="/images/chandelier.webp"
          alt=""
          width={900}
          height={837}
          sizes="(min-width: 768px) 430px, 82vw"
          className="relative h-auto w-full"
        />
      </div>
      <p
        className="statement-neon relative my-auto max-w-[16ch] pt-10 px-5 text-center font-display text-6xl uppercase leading-[.98] md:text-8xl"
        style={{ "--n": statementWords.length } as CSSProperties}
      >
        {statementWords.map((word, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed copy, words repeat
          <span key={i}>
            <span className="light-word" style={{ "--i": i } as CSSProperties}>
              {word}
            </span>{" "}
          </span>
        ))}
      </p>
    </Grow>
  );
}
