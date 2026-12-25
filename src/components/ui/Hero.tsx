import type { ReactNode } from "react";
import { preload } from "react-dom";

import { HeroVideo } from "@/components/ui/HeroVideo";

/**
 * The homepage hero: a full-width background video behind centred content -
 * badge, a two-line heading whose second line is in the brand gradient, a
 * lead and whatever goes under it (the search bar).
 *
 * The video is decorative: muted, looping, no controls, hidden from assistive
 * technology, and not shown under reduced motion, where the page's soft blue
 * background stands in (as it does while the video loads). A light overlay
 * keeps the text readable without darkening the hero.
 *
 * Above-the-fold text paints immediately; no reveal animation delays the
 * heading, lead or search controls on slower mobile devices.
 */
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
  /** The second line, in the brand gradient ("One Global Home."). */
  line2: string;
  lead?: string;
  /** Background video, from /public: a still poster, the desktop file and an optional phone file. */
  video?: { src: string; mobileSrc?: string; poster: string };
  /** Under the text: the search bar. */
  children?: ReactNode;
}) {
  // The poster is the hero's largest image: fetch it with the page, first.
  if (video) preload(video.poster, { as: "image", fetchPriority: "high" });
  return (
    <section className="relative isolate z-10 flex items-center">
      {video ? <HeroVideo src={video.src} mobileSrc={video.mobileSrc} poster={video.poster} /> : null}
      {/* Light wash over the video: readable text, still a light hero. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/80 via-bg/65 to-bg" />

      {/* The wider container: less empty space either side of the text. */}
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
