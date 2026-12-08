import { ICON_NAMES, type IconName, type Tone, type Visual } from "@/lib/visuals";

/** Reuse one cacheable path set instead of serializing every icon on every page. */
export function Icon({ name, className = "h-5 w-5", strokeWidth = 2 }: {
  name: IconName; className?: string; strokeWidth?: number;
}) {
  const symbol = ICON_NAMES.includes(name) ? name : "Calculator";
  return <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
    className={"lucide " + className}><use href={"/icons/ui.svg#" + symbol} /></svg>;
}

const TILE_SIZES = {
  xs: { box: "h-7 w-7", icon: "h-4 w-4" },
  sm: { box: "h-10 w-10", icon: "h-5 w-5" },
  md: { box: "h-12 w-12", icon: "h-6 w-6" },
  lg: { box: "h-14 w-14", icon: "h-7 w-7" },
  xl: { box: "h-16 w-16", icon: "h-8 w-8" },
} as const;

/**
 * The pastel circle every card leads with. Its colours come from the tone
 * classes in src/styles/components.css, which read the tokens.
 */
export function IconTile({
  visual,
  size = "md",
  shape = "circle",
  className = "",
}: {
  visual: Visual;
  size?: keyof typeof TILE_SIZES;
  shape?: "circle" | "rounded";
  className?: string;
}) {
  const dims = TILE_SIZES[size];
  return (
    <span
      aria-hidden
      className={`tile tone-${visual.tone} ${dims.box} ${
        shape === "circle" ? "rounded-full" : "rounded-lg"
      } ${className}`}
    >
      <Icon name={visual.icon} className={dims.icon} />
    </span>
  );
}

export type { Tone };
