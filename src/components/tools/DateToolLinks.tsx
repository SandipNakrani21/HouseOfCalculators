import Link from "next/link";
import type { LocaleCode } from "@/config/locales";
import type { TranslateFn } from "@/lib/i18n/core";
import { contentPath } from "@/lib/routes";

/** Distinguish elapsed calendar days from the inclusive weekday count. */
export function DateToolLinks({ slug, locale, t }: { slug: string; locale: LocaleCode; t: TranslateFn }) {
  const target = slug === "working-days" ? "date-difference" : slug === "date-difference" ? "working-days" : null;
  if (!target) return null;
  return <p className="text-sm leading-relaxed text-muted" data-date-tool-link={slug}>
    {t(`tool.${slug}.relatedCount`)}{" "}
    <Link href={contentPath(locale, "tools", "date-time", target)} className="text-primary underline underline-offset-4">
      {t(`tool.${target}.title`)}
    </Link>
  </p>;
}
