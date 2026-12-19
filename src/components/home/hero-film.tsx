"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/components/motion/use-scroll-frame";

const FILM = "/film/hero-v1-";
const WIDE = "(min-width: 768px)";
const FIT = "absolute inset-0 size-full object-cover object-[50%_40%]";
const GESTURES = ["touchend", "pointerup", "click", "keydown"] as const;

type Connection = { saveData?: boolean; effectiveType?: string };

const isSafari = () =>
  /AppleWebKit/.test(navigator.userAgent) &&
  !/Chrome|Chromium|Edg|Android/.test(navigator.userAgent);

export function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  /** Safari blocks autoplay in low power mode but still animates a film loaded as an image. */
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: Connection })
      .connection;
    const slow =
      connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    if (prefersReducedMotion() || slow) return;

    const wide = window.matchMedia(WIDE);
    const choose = () => {
      setPlaying(false);
      setSrc(`${FILM}${wide.matches ? "landscape" : "portrait"}.mp4`);
    };
    choose();
    wide.addEventListener("change", choose);
    return () => wide.removeEventListener("change", choose);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el || !src) return;
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");

    let visible = true;
    const stopWaiting = () => {
      for (const type of GESTURES) window.removeEventListener(type, play);
    };
    function play() {
      if (!el || !visible || document.hidden) return;
      el.play()
        .then(stopWaiting)
        .catch((error: DOMException) => {
          if (error.name !== "NotAllowedError") return;
          if (isSafari()) return setImageSrc(src);
          for (const type of GESTURES)
            window.addEventListener(type, play, { once: true, passive: true });
        });
    }

    const onVisibility = () => (document.hidden ? el.pause() : play());
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) play();
      else el.pause();
    });
    observer.observe(el);
    el.addEventListener("canplay", play, { once: true });
    document.addEventListener("visibilitychange", onVisibility);
    play();

    return () => {
      observer.disconnect();
      el.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", onVisibility);
      stopWaiting();
    };
  }, [src]);

  const layer = `${FIT} pointer-events-none transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`;

  return (
    <>
      <picture>
        <source
          media={WIDE}
          srcSet={`${FILM}landscape-poster.webp`}
          type="image/webp"
        />
        <source media={WIDE} srcSet={`${FILM}landscape-poster.jpg`} />
        <source srcSet={`${FILM}portrait-poster.webp`} type="image/webp" />
        <img
          src={`${FILM}portrait-poster.jpg`}
          alt="Friends arriving at Veranda's lit shopfront at dusk"
          fetchPriority="high"
          className={FIT}
        />
      </picture>
      {src &&
        (imageSrc === src ? (
          // biome-ignore lint/performance/noImgElement: a film, not an optimisable image
          <img
            src={src}
            alt=""
            aria-hidden="true"
            onLoad={() => setPlaying(true)}
            className={layer}
          />
        ) : (
          <video
            key={src}
            ref={video}
            src={src}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            disablePictureInPicture
            disableRemotePlayback
            onPlaying={() => setPlaying(true)}
            className={layer}
          />
        ))}
    </>
  );
}
