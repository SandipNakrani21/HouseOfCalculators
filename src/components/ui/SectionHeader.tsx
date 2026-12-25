import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/Link";
import type { ReactNode } from "react";

import { IconTile } from "@/components/ui/Icon";
import type { Visual } from "@/lib/visuals";

export function SectionHeader({
  title,
  description,
  action,
  eyebrow,
  visual,
  align = "start",
  id,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  eyebrow?: string;
  visual?: Visual;
  align?: "start" | "center";
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div
      data-reveal="up"
      className={`mb-8 flex flex-wrap gap-4 sm:mb-10 ${
        centered ? "flex-col items-center text-center" : "items-end justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : undefined}>
        {eyebrow ? <p className="mb-1 text-sm font-semibold text-primary">{eyebrow}</p> : null}
        <h2 id={id} className={`flex items-center gap-3 text-h2 ${centered ? "justify-center" : ""}`}>
          {visual ? <IconTile visual={visual} size="sm" shape="rounded" /> : null}
          {title}
        </h2>
        {description ? (
          <p className={`mt-2 max-w-2xl text-[0.8125rem] leading-relaxed text-muted sm:text-sm ${centered ? "mx-auto" : ""}`}>
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function ViewAllLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-primary hover:text-primary-dark"
    >
      {label}
      <ArrowRight aria-hidden className="card-arrow h-4 w-4" />
    </Link>
  );
}
