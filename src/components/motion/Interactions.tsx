"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Interactions() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPointerDown = (event: PointerEvent) => {
      if (reduced.matches || event.button !== 0) return;
      const target = (event.target instanceof Element ? event.target : null)?.closest<HTMLElement>(".btn, .btn-primary, .btn-outline, .btn-white");
      if (!target) return;
      const box = target.getBoundingClientRect();
      const size = Math.max(box.width, box.height) * 2.2;
      const ink = document.createElement("span");
      ink.className = "ripple-ink";
      ink.style.width = ink.style.height = `${size}px`;
      ink.style.left = `${event.clientX - box.left}px`;
      ink.style.top = `${event.clientY - box.top}px`;
      target.appendChild(ink);
      ink.addEventListener("animationend", () => ink.remove(), { once: true });
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!document.querySelector("[data-parallax]")) return;

    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.5);
      root.style.setProperty("--scroll-y", y.toFixed(0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
