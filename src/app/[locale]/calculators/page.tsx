import type { Metadata } from "next";
import { ListingPage } from "@/components/layout/ListingPage";
import { calculatorCopy } from "@/lib/calculator-copy";
import { sectionVisual, categoryVisual, itemVisual } from "@/lib/visuals";
import { notFound } from "next/navigation";

import { ViewAllLink } from "@/components/ui/SectionHeader";
import { calculatorsFor } from "@/config/calculators";
import { canonicalCountryToolSlug } from "@/config/calculators/canonical-slug";
import { CALCULATOR_CATEGORIES, categoryKey } from "@/config/categories";
import { localeFromPath } from "@/config/locales";
import { priorityPages } from "@/config/priority-pages";
import { createTranslator } from "@/lib/i18n";
import { categoryPath, contentPath, countryPath, countryToolPath, localeHome, sectionPath } from "@/lib/routes";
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
    path: sectionPath(locale.code, "calculators"),
    title: t("section.calculators.metaTitle"),
    description: t("section.calculators.desc"),
  });
}

export default async function CalculatorsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = localeFromPath((await params).locale);
  if (!locale) notFound();

  const t = createTranslator(locale.language, locale.code);
  const code = locale.code;
  const country = locale.defaultCountry;
  const available = calculatorsFor(country);
  // Generic calculators have one stable URL; the country-specific ones are
  // listed under Country Tools. Where the market has a priority list, the home
  // country's own come first here too: income tax is what many visitors want.
  const calculators = available.filter((calc) => !calc.isCountrySpecific);
  const homeTools = priorityPages(code)
    ? available.filter((calc) => calc.isCountrySpecific && canonicalCountryToolSlug(calc.slug, country) === calc.slug)
    : [];

  return (
    <ListingPage
      locale={code}
      breadcrumbLabel={t("a11y.breadcrumb")}
      loadMoreLabel={t("common.loadMore")}
      trail={[
        { name: t("nav.home"), path: localeHome(code) },
        { name: t("section.calculators"), path: sectionPath(code, "calculators") },
      ]}
      header={{
        visual: sectionVisual("calculators"),
        title: t("section.calculators"),
        description: t("section.calculators.intro"),
      }}
      groups={[{
        key: "country",
        title: t("country.page.title", { country: t(`country.${country}`) }),
        visual: sectionVisual("countries"),
        action: <ViewAllLink href={countryPath(code, country)} label={t("common.viewAll")} />,
        items: homeTools.map((calc) => ({
          key: calc.slug,
          href: countryToolPath(code, country, calc.slug),
          visual: itemVisual("calculators", calc.category, calc.slug),
          ...calculatorCopy(calc, t, country, locale.language),
        })),
      }, ...CALCULATOR_CATEGORIES.map((category) => ({
        key: category,
        title: t(categoryKey("calculators", category)),
        visual: categoryVisual("calculators", category),
        action: <ViewAllLink href={categoryPath(code, "calculators", category)} label={t("common.viewAll")} />,
        items: calculators
          .filter((calc) => calc.category === category)
          .map((calc) => ({
            key: calc.slug,
            href: contentPath(code, "calculators", category, calc.slug),
            visual: itemVisual("calculators", category, calc.slug),
            ...calculatorCopy(calc, t, country, locale.language),
          })),
      }))]}
    />
  );
}
