import type { CSSProperties } from "react";

import type { Tone } from "@/lib/visuals";

export function Glow({
  tone = "blue",
  className = "",
  size = 420,
  delay = 0,
}: {
  tone?: Tone;
  className?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <div
      aria-hidden
      className={`animate-drift pointer-events-none absolute -z-10 rounded-full opacity-[0.3] blur-3xl tone-${tone} ${className}`}
      style={
        {
          width: size,
          height: size,
          background: "radial-gradient(circle, var(--tile-fg) 0%, transparent 65%)",
          "--delay": `${-delay}ms`,
        } as CSSProperties
      }
    />
  );
}
