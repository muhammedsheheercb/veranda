"use client";

import {
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "@/components/motion/use-scroll-frame";
import type { Dish } from "@/lib/content";

const AUTOPLAY_MS = 3200;
const REST_AFTER_TOUCH_MS = 8000;
const INTERACTIONS = [
  "pointerdown",
  "pointermove",
  "touchend",
  "wheel",
  "focusin",
];
const ARROW =
  "grid size-14 place-items-center rounded-full border border-neon/40 text-lg transition-colors hover:bg-linen hover:text-night disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-linen max-md:hidden";

const pad = (n: number) => String(n).padStart(2, "0");

function stepWidth(track: HTMLElement) {
  const card = track.firstElementChild as HTMLElement;
  return (
    card.offsetWidth + Number.parseFloat(getComputedStyle(track).columnGap)
  );
}

function DishCard({
  dish,
  index,
  total,
}: {
  dish: Dish;
  index: number;
  total: number;
}) {
  return (
    <li className="w-[88%] shrink-0 snap-start sm:w-[20rem] md:w-[22rem]">
      <div className="dish-arch relative aspect-[4/5] overflow-hidden md:aspect-[5/4] border border-neon/25 bg-night-2">
        <span
          aria-hidden="true"
          className="logo absolute inset-x-[22%] top-1/2 -translate-y-1/2 opacity-30"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-4 text-xs font-semibold tracking-[.22em] text-neon"
        >
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
      <p className="mt-6 text-[.7rem] uppercase tracking-[.22em] text-mist">
        {dish.section}
      </p>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[1.7rem] leading-tight">
          {dish.name}
        </h3>
        <p className="shrink-0 tabular-nums text-neon">{dish.price}</p>
      </div>
      <p className="mt-2 line-clamp-2 text-sm text-mist">{dish.description}</p>
    </li>
  );
}

type DishSliderProps = { dishes: Dish[]; heading: ReactNode; link: ReactNode };

export function DishSlider({ dishes, heading, link }: DishSliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [position, setPosition] = useState({
    progress: 0,
    start: true,
    end: false,
  });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPosition({
      progress: max > 0 ? el.scrollLeft / max : 1,
      start: el.scrollLeft < 4,
      end: el.scrollLeft > max - 4,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const el = track.current;
    const area = el?.parentElement;
    if (!el || !area || prefersReducedMotion()) return;

    let visible = false;
    let restUntil = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    const rest = () => {
      restUntil = Date.now() + REST_AFTER_TOUCH_MS;
    };
    for (const type of INTERACTIONS)
      area.addEventListener(type, rest, { passive: true });

    const timer = setInterval(() => {
      if (!visible || document.hidden || Date.now() < restUntil) return;
      const atEnd = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      el.scrollTo({
        left: atEnd ? 0 : el.scrollLeft + stepWidth(el),
        behavior: "smooth",
      });
    }, AUTOPLAY_MS);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      for (const type of INTERACTIONS) area.removeEventListener(type, rest);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    el?.scrollBy({
      left: direction * stepWidth(el),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const startDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = event.currentTarget;
    drag.current = { x: event.clientX, left: el.scrollLeft };
    el.classList.add("dragging");
    el.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (!drag.current) return;
    event.currentTarget.scrollLeft =
      drag.current.left - (event.clientX - drag.current.x);
  };
  const endDrag = () => {
    drag.current = null;
    track.current?.classList.remove("dragging");
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous dishes"
            disabled={position.start}
            onClick={() => step(-1)}
            className={ARROW}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next dishes"
            disabled={position.end}
            onClick={() => step(1)}
            className={ARROW}
          >
            →
          </button>
          {link}
        </div>
      </div>
      <ul
        ref={track}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard scroll the track
        tabIndex={0}
        aria-label="Dishes from the menu"
        onScroll={measure}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="dish-track -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-1 md:-mx-8 md:mt-14 md:scroll-px-8 md:gap-10 md:px-8"
      >
        {dishes.map((dish, i) => (
          <DishCard
            key={dish.name}
            dish={dish}
            index={i}
            total={dishes.length}
          />
        ))}
      </ul>
      <div aria-hidden="true" className="mt-8 flex items-center gap-5">
        <span className="relative h-px flex-1 bg-neon/25">
          <span
            className="absolute -top-px h-[3px] w-1/4 rounded-full bg-neon"
            style={{ left: `${75 * position.progress}%` }}
          />
        </span>
        <span className="text-xs uppercase tracking-[.22em] text-mist">
          <span className="md:hidden">Swipe</span>
          <span className="max-md:hidden">Drag</span>
        </span>
      </div>
    </>
  );
}
