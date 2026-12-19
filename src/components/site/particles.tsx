import type { CSSProperties } from "react";

/** Deterministic scatter, so server and client agree on every particle. */
function scatter(count: number, spread: number) {
  return Array.from({ length: count }, (_, i) => {
    const duration = 11 + ((i * 7) % 9);
    const drift = (i % 2 ? 1 : -1) * (30 + ((i * 23) % 60));
    const delay = Number(((i * 5.3) % duration).toFixed(1));
    return {
      id: `${spread}-${i}`,
      style: {
        left: `${(5 + i * spread) % 97}%`,
        "--s": 0.7 + ((i * 3) % 5) * 0.15,
        "--x": `${drift}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${-delay}s`,
      } as CSSProperties,
    };
  });
}

const petals = scatter(10, 31);
const embers = scatter(14, 43);

export function Particles() {
  return (
    <div aria-hidden="true" className="particles">
      {petals.map(({ id, style }) => (
        <i key={id} className="p-petal" style={style} />
      ))}
      {embers.map(({ id, style }) => (
        <i key={id} className="p-ember" style={style} />
      ))}
    </div>
  );
}
