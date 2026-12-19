import { marqueeWords } from "@/lib/content";

export function MarqueeSection() {
  return (
    <section className="words glow overflow-hidden py-16 md:py-24">
      <h2 className="script relative z-10 -mb-4 px-5 text-center text-6xl md:-mb-8 md:text-8xl">
        Come and share
      </h2>
      <p className="sr-only">{marqueeWords.join(", ")}</p>
      <div aria-hidden="true" className="marquee flex w-max">
        {["first", "second"].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {marqueeWords.map((word) => (
              <span
                key={word}
                className="flex items-center font-display text-8xl uppercase leading-none md:text-[11rem]"
              >
                <span className="word-neon">{word}</span>
                <span className="px-6 text-3xl text-neon md:px-10">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
