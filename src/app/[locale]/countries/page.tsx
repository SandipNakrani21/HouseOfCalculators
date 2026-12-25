import type { Metadata } from "next";
import { ListingPage } from "@/components/layout/ListingPage";
import { CountryBadge } from "@/components/ui/CountryBadge";
import { sectionVisual } from "@/lib/visuals";
import { notFound } from "next/navigation";

import { calculatorsFor } from "@/config/calculators";
import { canonicalCountryToolSlug } from "@/config/calculators/publication";
import { COUNTRY_CODES } from "@/config/countries";
import { localeFromPath } from "@/config/locales";
import { createTranslator } from "@/lib/i18n";
import { countryPath, localeHome, sectionPath } from "@/lib/routes";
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
    path: sectionPath(locale.code, "countries"),
    title: t("section.countries"),
    description: describeWith(t("section.countries.desc"), t("section.countries.intro")),
  });
}

export default async function CountriesPage({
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
        { name: t("section.countries"), path: sectionPath(code, "countries") },
      ]}
      header={{
        visual: sectionVisual("countries"),
        title: t("section.countries"),
        description: t("section.countries.intro"),
      }}
      items={COUNTRY_CODES.filter(country => calculatorsFor(country).some(calc => calc.isCountrySpecific)).map((country) => ({
        key: country,
        href: countryPath(code, country),
        media: <CountryBadge code={country} size="lg" />,
        title: t(`country.${country}`),
        description: t("country.toolCount", {
          count: calculatorsFor(country).filter((calc) => calc.isCountrySpecific && canonicalCountryToolSlug(calc.slug, country) === calc.slug).length,
        }),
      }))}
    />
  );
}
