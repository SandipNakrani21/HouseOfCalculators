import type { Metadata } from "next";
import Link from "next/link";
import { ListingPage } from "@/components/layout/ListingPage";
import { sectionVisual, categoryVisual } from "@/lib/visuals";
import { notFound } from "next/navigation";

import { CONVERTERS, pairSlug } from "@/config/converters/definitions";
import { findUnit } from "@/config/converters/units";
import { localeFromPath } from "@/config/locales";
import { createTranslator } from "@/lib/i18n";
import { categoryPath, contentPath, localeHome, sectionPath } from "@/lib/routes";
import { describeWith } from "@/lib/search-copy";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = localeFromPath((await params).locale);
  if (!locale) return {};
  const t = createTranslator(locale.language, locale.code);
  return buildMetadata({
    locale: locale.code,
    path: sectionPath(locale.code, "converters"),
    title: t("section.converters"),
    description: describeWith(t("section.converters.desc"), t("section.converters.intro")),
  });
}

export default async function ConvertersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = localeFromPath((await params).locale);
  if (!locale) notFound();

  const t = createTranslator(locale.language, locale.code);
  const code = locale.code;

  return (
    <ListingPage
      locale={code}
      breadcrumbLabel={t("a11y.breadcrumb")}
      loadMoreLabel={t("common.loadMore")}
      trail={[
        { name: t("nav.home"), path: localeHome(code) },
        { name: t("section.converters"), path: sectionPath(code, "converters") },
      ]}
      header={{
        visual: sectionVisual("converters"),
        title: t("section.converters"),
        description: t("section.converters.intro"),
      }}
      items={CONVERTERS.map((converter) => ({
        key: converter.slug,
        href: categoryPath(code, "converters", converter.category),
        visual: categoryVisual("converters", converter.category),
        title: t(converter.titleKey),
        description: t(converter.descKey),
      }))}
    >
      {/* Every pair page, one click from here instead of only from its own converter. */}
      <section className="section-gap" aria-labelledby="all-pairs">
        <h2 id="all-pairs" className="text-xl font-bold">{t("conv.popular")}</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          {CONVERTERS.map((converter) => (
            <div key={converter.slug}>
              <h3 className="text-base font-bold">{t(converter.titleKey)}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {converter.featuredPairs.map(([from, to]) => (
                  <li key={`${from}-${to}`}>
                    <Link href={contentPath(code, "converters", converter.category, pairSlug(converter, from, to))} className="chip chip-outline">
                      {t("conv.pair.short", { from: t(findUnit(converter, from)!.labelKey), to: t(findUnit(converter, to)!.labelKey) })}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </ListingPage>
  );
}
