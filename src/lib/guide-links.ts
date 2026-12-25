import type { RelatedItem } from "@/components/layout/DetailPage";
import type { Section } from "@/config/categories";
import { guidesFor } from "@/config/guides/definitions";
import type { LocaleCode } from "@/config/locales";
import type { TranslateFn } from "@/lib/i18n/core";
import { contentPath } from "@/lib/routes";
import { itemVisual } from "@/lib/visuals";

export function guideLinksFor(
  locale: LocaleCode,
  t: TranslateFn,
  section: Section,
  slug: string,
): RelatedItem[] {
  return guidesFor(section, slug).map((guide) => ({
    key: `guide:${guide.slug}`,
    href: contentPath(locale, "guides", guide.category, guide.slug),
    title: t(guide.titleKey),
    description: t(guide.descKey),
    visual: itemVisual("guides", guide.category, guide.slug),
  }));
}
