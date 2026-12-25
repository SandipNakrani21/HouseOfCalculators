"use client";

import { useEffect, useRef } from "react";

export function HeroVideo({ src, mobileSrc, poster }: { src: string; mobileSrc?: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const play = () => {
      if (!cancelled) video.play().catch(() => {});
    };
    const start = () => {
      if (cancelled) return;
      video.addEventListener("canplay", play, { once: true });
      video.preload = "auto";
      video.load();
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(start, { timeout: 2000 });
      else setTimeout(start, 200);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      video.removeEventListener("canplay", play);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-hidden
      tabIndex={-1}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
    >
      {mobileSrc ? <source src={mobileSrc} type="video/mp4" media="(max-width: 767px)" /> : null}
      <source src={src} type="video/mp4" />
    </video>
  );
}
