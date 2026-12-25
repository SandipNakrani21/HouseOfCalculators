import type { ReactNode } from "react";
import { preload } from "react-dom";

import { HeroVideo } from "@/components/ui/HeroVideo";

export function Hero({
  badge,
  line1,
  line2,
  lead,
  video,
  children,
}: {
  badge?: ReactNode;
  line1: string;
  line2: string;
  lead?: string;
  video?: { src: string; mobileSrc?: string; poster: string };
  children?: ReactNode;
}) {
  if (video) preload(video.poster, { as: "image", fetchPriority: "high" });
  return (
    <section className="relative isolate z-10 flex items-center">
      {video ? <HeroVideo src={video.src} mobileSrc={video.mobileSrc} poster={video.poster} /> : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/80 via-bg/65 to-bg" />

      <div className="container-page py-6 text-center [--container:var(--container-wide)] sm:py-8 lg:py-10">
        <div className="mx-auto max-w-6xl">
          {badge ? <div className="flex justify-center">{badge}</div> : null}

          <h1 className="mt-4 text-[clamp(1.5rem,5.5vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight sm:mt-5">
            {line1}{/[\u3000-\u9fff]$/.test(line1) ? "" : " "}
            <span className="text-gradient block pb-1">
              {line2}
            </span>
          </h1>

          {lead ? (
            <p
              className="mx-auto mt-4 max-w-4xl text-sm leading-relaxed text-text sm:text-lg lg:text-xl"
            >
              {lead}
            </p>
          ) : null}

          {children ? (
            <div className="relative z-10 mt-5 sm:mt-6">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
