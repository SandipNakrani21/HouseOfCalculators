"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const ENTER_RATIO = 0.08;

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const all = () => document.querySelectorAll<HTMLElement>("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      all().forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const watched = new WeakSet<Element>();
    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting && (entry.intersectionRatio >= ENTER_RATIO || entry.boundingClientRect.height > window.innerHeight)) {
            element.classList.add("is-visible");
            if (element.hasAttribute("data-reveal-once")) intersection.unobserve(element);
          } else if (!entry.isIntersecting && !element.contains(document.activeElement)) {
            element.classList.remove("is-visible");
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: [0, ENTER_RATIO] },
    );

    const watch = () =>
      all().forEach((element) => {
        if (watched.has(element)) return;
        watched.add(element);
        intersection.observe(element);
      });
    watch();
    document.documentElement.classList.add("reveal-ready");

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      let element: Element | null = event.target;
      while (element) {
        if (element.hasAttribute("data-reveal")) element.classList.add("is-visible");
        element = element.parentElement;
      }
    };
    document.addEventListener("focusin", revealFocused);

    const mutations = new MutationObserver(watch);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersection.disconnect();
      mutations.disconnect();
      document.removeEventListener("focusin", revealFocused);
      document.documentElement.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
