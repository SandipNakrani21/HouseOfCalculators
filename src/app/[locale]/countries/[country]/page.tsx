import type { Metadata } from "next";
import { ListingPage } from "@/components/layout/ListingPage";
import { calculatorCopy } from "@/lib/calculator-copy";
import { calculatorReviewPeriod } from "@/lib/calculator-search-copy";
import { itemVisual } from "@/lib/visuals";
import { notFound } from "next/navigation";

import { CountryBadge } from "@/components/ui/CountryBadge";
import { calculatorsFor } from "@/config/calculators";
import { ruleReview } from "@/config/calculators/provenance";
import { canonicalCountryToolSlug } from "@/config/calculators/canonical-slug";
import { COUNTRIES, COUNTRY_CODES, isCountryCode } from "@/config/countries";
import { LOCALES, localeFromPath } from "@/config/locales";
import { longDate } from "@/lib/format";
import { createTranslator } from "@/lib/i18n";
import {
  countryPath,
  countryToolPath,
  localeHome,
  sectionPath,
} from "@/lib/routes";
import { TITLE_WIDTH, textWidth } from "@/lib/search-copy";
import { sourceLabel } from "@/lib/source-label";
import { buildMetadata, readyLocales } from "@/lib/seo";

type Params = { locale: string; country: string };

export function generateStaticParams() {
  return readyLocales().flatMap((code) =>
    COUNTRY_CODES.filter(country => calculatorsFor(country).some(calc => calc.isCountrySpecific)).map((country) => ({ locale: LOCALES[code].path, country })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale: path, country } = await params;
  const locale = localeFromPath(path);
  if (!locale || !isCountryCode(country)) return {};

  const t = createTranslator(locale.language, locale.code);
  const name = t(`country.${country}`);
  const title = t("country.page.metaTitle", { country: name });
  return buildMetadata({
    locale: locale.code,
    path: countryPath(locale.code, country),
    title: textWidth(title) > TITLE_WIDTH ? t("country.page.title", { country: name }) : title,
    description: t("country.page.desc", { country: name }),
    noindex: !calculatorsFor(country).some(calc => calc.isCountrySpecific),
  });
}

export default async function CountryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { locale: path, country } = await params;
  const locale = localeFromPath(path);
  if (!locale || !isCountryCode(country)) notFound();

  const t = createTranslator(locale.language, locale.code);
  const code = locale.code;
  const name = t(`country.${country}`);
  const config = COUNTRIES[country];
  const tools = calculatorsFor(country).filter((calc) => calc.isCountrySpecific && canonicalCountryToolSlug(calc.slug, country) === calc.slug);
  if (!tools.length) notFound();
  const reviews = tools.flatMap((calc) => {
    const review = ruleReview(calc.slug, country);
    return review && review.kind !== "formula"
      ? [{ slug: calc.slug, title: calculatorCopy(calc, t, country, locale.language).title, review }]
      : [];
  });

  return (
    <ListingPage
      locale={code}
      breadcrumbLabel={t("a11y.breadcrumb")}
      loadMoreLabel={t("common.loadMore")}
      trail={[
        { name: t("nav.home"), path: localeHome(code) },
        { name: t("section.countries"), path: sectionPath(code, "countries") },
        { name, path: countryPath(code, country) },
      ]}
      header={{
        media: <CountryBadge code={country} size="xl" className="ring-4 ring-surface shadow-[var(--shadow-card)]" />,
        eyebrow: t("section.countries"),
        title: t("country.page.title", { country: name }),
        description: t("country.page.intro", { country: name }),
        children: (
          <div>
          {country === "pl" ? <p className="mt-4 max-w-3xl text-sm leading-relaxed text-on-navy-muted">{t("country.pl.selection")}</p> : null}
          <dl className="card mt-5 flex flex-wrap gap-x-10 gap-y-3 px-5 py-4">
            <div>
              <dt className="text-xs font-medium text-muted">{t("country.currency")}</dt>
              <dd className="text-sm font-bold text-heading">
                {config.currency.symbol} {config.currency.code}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted">{t("country.numberFormat")}</dt>
              <dd className="tabular text-sm font-bold text-heading">
                {new Intl.NumberFormat(`en-${config.region}-u-nu-latn`).format(1234567.89)}
              </dd>
            </div>
          </dl>
          </div>
        ),
      }}
      items={tools.map((calc) => ({
        key: calc.slug,
        href: countryToolPath(code, country, calc.slug),
        visual: itemVisual("calculators", calc.category, calc.slug),
        ...calculatorCopy(calc, t, country, locale.language),
      }))}
      emptyLabel={t("category.empty")}
    >
      {reviews.length ? (
        <section className="card mt-10 space-y-5 p-5 sm:p-7">
          <h2 className="text-lg font-bold text-heading">{t("calc.sources")}</h2>
          {reviews.map(({ slug, title, review }) => (
            <div key={slug}>
              <h3 className="font-semibold text-heading">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {t("calc.ruleReview", {
                  period: calculatorReviewPeriod(review.period, t) ?? review.period,
                  revision: review.revision,
                  date: longDate(code, review.reviewed),
                })}
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {review.sources.map((source) => (
                  <li key={source}>
                    <a className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]" href={source} target="_blank" rel="noreferrer">
                      {sourceLabel(source)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ) : null}
    </ListingPage>
  );
}
