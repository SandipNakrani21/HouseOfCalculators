import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/Link";
import type { ReactNode } from "react";

import { IconTile } from "@/components/ui/Icon";
import type { Visual } from "@/lib/visuals";

export function ContentCard({
  href,
  icon,
  visual,
  media,
  title,
  description,
  meta,
  layout = "row",
}: {
  href: string;
  icon?: string;
  visual?: Visual;
  media?: ReactNode;
  title: string;
  description?: string;
  meta?: string;
  layout?: "row" | "stack" | "adaptive";
}) {
  const tile = media ? (
    <span className="shrink-0 self-start transition-transform duration-300 group-hover:scale-110">{media}</span>
  ) : visual ? (
    <IconTile
      visual={visual}
      size={layout === "row" ? "lg" : "md"}
      className={`self-start ${layout === "adaptive" ? "sm:h-14 sm:w-14" : ""}`}
    />
  ) : (
    <span
      aria-hidden
      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary-light text-2xl"
    >
      {icon}
    </span>
  );

  return (
    <Link
      href={href}
      className={`card card-link group flex h-full ${
        layout === "stack"
          ? "flex-col gap-4 p-6 sm:min-h-[12rem] sm:p-7"
          : layout === "adaptive"
            ? "flex-row gap-4 p-6 xs:flex-col sm:min-h-[9.5rem] sm:flex-row sm:gap-5 sm:p-7"
            : "gap-4 p-6 sm:min-h-[9rem] sm:gap-5 sm:p-7"
      }`}
    >
      {tile}
      <span className="flex min-w-0 flex-1 flex-col">
        {meta ? (
          <span
            className={`badge badge-sm mb-1.5 ${visual ? `tone-${visual.tone} badge-tone` : "badge-soft"}`}
          >
            {meta}
          </span>
        ) : null}
        <span className="text-[0.9375rem] font-bold leading-snug text-heading transition-colors group-hover:text-primary">
          {title}
        </span>
        {description ? (
          <span className="mb-3 mt-1 line-clamp-2 text-xs leading-relaxed text-muted sm:text-[0.8125rem]">
            {description}
          </span>
        ) : null}
        <ArrowRight
          aria-hidden
          className="card-arrow mt-auto h-4 w-4 shrink-0 text-heading group-hover:text-primary"
        />
      </span>
    </Link>
  );
}

export function CategoryCard(props: {
  href: string;
  visual: Visual;
  title: string;
  description?: string;
}) {
  return <ContentCard layout="adaptive" {...props} />;
}

export function CalculatorCard(props: {
  href: string;
  visual?: Visual;
  title: string;
  description?: string;
  meta?: string;
  media?: ReactNode;
}) {
  return <ContentCard layout="row" {...props} />;
}

export function CardGrid({
  children,
  columns = 3,
  dense = false,
  className = "",
}: {
  children: ReactNode;
  columns?: 2 | 3 | 4;
  dense?: boolean;
  className?: string;
}) {
  const grid = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-3",
  }[columns];
  const classes = `grid ${dense ? "grid-cols-1 gap-4 xs:grid-cols-2 sm:gap-5 lg:gap-6" : "gap-4 sm:gap-5 lg:gap-6"} ${grid} ${className}`;

  return (
    <ul data-reveal="stagger" className={classes}>
      {children}
    </ul>
  );
}
