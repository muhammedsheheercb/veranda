"use client";

import { useAnimationFrame, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/use-scroll-frame";

const MAX_SPEED = 18;

/** A pendant lamp on a damped pendulum, nudged by scrolling and by the pointer. */
export function RoomLight() {
  const lamp = useRef<HTMLDivElement>(null);
  const inView = useInView(lamp);
  const swing = useRef({ angle: 0, speed: 0 });

  const push = (amount: number) => {
    const { speed } = swing.current;
    swing.current.speed = Math.max(
      -MAX_SPEED,
      Math.min(MAX_SPEED, speed + amount),
    );
  };

  useAnimationFrame((time, delta) => {
    const el = lamp.current;
    if (!el || !inView || prefersReducedMotion()) return;
    const state = swing.current;
    const dt = Math.min(delta / 1000, 0.05);
    state.speed += (-9 * state.angle - 0.7 * state.speed) * dt;
    state.angle += state.speed * dt;
    el.style.rotate = `${(state.angle + 0.8 * Math.sin(time / 1100)).toFixed(2)}deg`;
  });

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const distance = Math.abs(window.scrollY - last);
      last = window.scrollY;
      const state = swing.current;
      const kick = 0.035 * Math.min(distance, 80) * (state.speed < 0 ? -1 : 1);
      state.speed = Math.max(
        -MAX_SPEED,
        Math.min(MAX_SPEED, state.speed + kick),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={lamp}
      className="room-light"
      onPointerEnter={(event) => {
        const { left, width } = event.currentTarget.getBoundingClientRect();
        push(event.clientX < left + width / 2 ? -12 : 12);
      }}
    >
      <Image
        src="/images/sputnik-light.webp"
        alt=""
        width={900}
        height={900}
        sizes="(min-width: 768px) 288px, 128px"
        className="h-auto w-full"
      />
    </div>
  );
}
