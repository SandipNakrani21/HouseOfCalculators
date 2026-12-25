import { Interpretation, hasInterpretation } from "@/components/calculator/Interpretation";
import { BodyFatMethod } from "@/components/calculator/BodyFatMethod";
import { ScopeList } from "@/components/calculator/ScopeList";
import { CalculatorCountryNote } from "@/components/calculator/CalculatorRunner";
import { CalculatorEntry } from "@/components/calculator/CalculatorEntry";
import { DetailPage } from "@/components/layout/DetailPage";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { calculatorsFor } from "@/config/calculators";
import { CALCULATOR_METADATA } from "@/config/calculators/metadata";
import { countryRelevanceOf } from "@/config/calculators/types";
import type { CalcContext, CalculatorDef } from "@/config/calculators/types";
import { categoryKey } from "@/config/categories";
import { COUNTRIES, type CountryCode } from "@/config/countries";
import type { LanguageCode } from "@/config/languages";
import type { LocaleCode } from "@/config/locales";
import { calculatorCopy } from "@/lib/calculator-copy";
import { calculatorReviewPeriod, calculatorRuleYear, calculatorSearchCopy } from "@/lib/calculator-search-copy";
import { createFormatter, longDate } from "@/lib/format";
import { guideLinksFor } from "@/lib/guide-links";
import { createTranslator } from "@/lib/i18n";
import { calculatorPath, categoryPath, countryToolPath } from "@/lib/routes";
import { calculatorLocales } from "@/lib/seo";
import { itemVisual } from "@/lib/visuals";
import { calculatorsCta } from "@/lib/cta";
import { healthReferences, reviewScopeKey, ruleReview } from "@/config/calculators/provenance";
import { WorkedExample } from "@/components/calculator/WorkedExample";
import { canonicalCountryToolSlug, isCalculatorPublished } from "@/config/calculators/publication";
import { LoanComparison } from "@/components/calculator/LoanComparison";
import { RetirementComparison } from "@/components/calculator/RetirementComparison";
import { reviewedCalculator } from "@/config/calculators/reviewed";
import { sourceFor, sourceLabel } from "@/lib/source-label";
import { countryReviewFaqs } from "@/lib/country-review-faq";
import { calculatorAnswer } from "@/lib/calculator-answer";
import { hasAnswers, hasLocalSources, pageAnswer } from "@/config/page-answers";

/** schema.org application categories for the calculator subjects. */
const APP_CATEGORY: Record<string, string> = {
  finance: "FinanceApplication",
  business: "BusinessApplication",
  health: "HealthApplication",
  education: "EducationalApplication",
  math: "EducationalApplication",
};

/**
 * The calculator page, shared by the subject-category route and the country
 * tool route. Everything except the interactive card is server rendered, so
 * the explanation and FAQ are in the HTML a crawler receives.
 */
export function CalculatorPageBody({
  locale,
  language,
  calculator,
  country,
  trail,
  /** Country tools are about one country and do not offer a country switch. */
  lockCountry = false,
}: {
  locale: LocaleCode;
  language: LanguageCode;
  calculator: CalculatorDef;
  country: CountryCode;
  trail: Crumb[];
  lockCountry?: boolean;
}) {
  const t = createTranslator(language, locale);
  const fmt = createFormatter(country, language, t);
  const ctx: CalcContext = { countryCode: country, country: COUNTRIES[country], t, fmt };
  const params = calculator.params?.(ctx);
  const relevance = countryRelevanceOf(calculator);
  const rules = ruleReview(calculator.slug, country);
  const review = rules && { ...rules, sources: rules.sources.map((href) => sourceFor(href, language)) };
  const displayedPeriod = calculatorReviewPeriod(review?.period, t);
  const ruleYear = calculatorRuleYear(review?.period, t);
  const searchCopy = calculatorSearchCopy(locale, calculator.slug, country, review?.period);
  const replacement = reviewedCalculator(calculator.slug, country);
  // The reviewed scope already appears beside the inputs/results and in the
  // source panel. Use this section for worked arithmetic, not another copy.
  const explanationKeys = replacement || hasInterpretation(calculator.slug) ? [] : calculator.explainerKeys;
  const explanationFormula = replacement ? undefined : calculator.formula;
  const pagePath = trail[trail.length - 1]?.path ?? "/";
  const written = pageAnswer(locale, pagePath);
  const method = written?.method;
  const references = healthReferences(calculator.slug);
  // The BMI categories are international; readers get their own authorities where listed.
  const health = references && calculator.slug === "bmi" && hasLocalSources(locale, pagePath) ? { ...references, sources: [] } : references;
  // A formula has no national rules, so its reading list can follow the reader's language.
  const reviewSources = review?.kind === "formula" && hasLocalSources(locale, pagePath) ? [] : review?.sources ?? [];
  const faqItems = [
    ...(lockCountry && review && review.kind !== "formula" ? countryReviewFaqs({
      t,
      country: t(`country.${country}`),
      calculator: t(calculator.titleKey, params),
      period: ruleYear,
      scope: t(reviewScopeKey(calculator.slug, country)),
      sources: review.sources,
    // Written questions cover the scope; the full text is already beside the result.
    }).filter(item => !written?.faq || item.id !== "review-scope") : []),
    ...(calculator.faqKeys ?? []).map(key => ({
      id: key,
      question: t(`${key}.q`, params),
      answer: t(`${key}.a`, params),
    })),
  ];

  const related = relatedTo(calculator, country, lockCountry)
    // A tool this language version does not list is noindexed there.
    .filter((item) => item.isCountrySpecific || calculatorLocales(item).includes(locale))
    .filter((item) => !item.isCountrySpecific || canonicalCountryToolSlug(item.slug, country) === item.slug)
    .filter((item) => calculatorPath(locale, item, country) !== calculatorPath(locale, calculator, country))
    .slice(0, 6)
    .map((item) => ({
      key: item.slug,
      href: calculatorPath(locale, item, country),
      visual: itemVisual("calculators", item.category, item.slug),
      ...calculatorCopy(item, t, country, language),
    }));

  // A country tool links its versions for the other countries that have it,
  // so each one is reachable from more than its own country page.
  const elsewhere = lockCountry
    ? calculator.countries
        .filter((other) => other !== country && isCalculatorPublished(calculator, other))
        .map((other) => ({
          key: other,
          href: countryToolPath(locale, other, canonicalCountryToolSlug(calculator.slug, other)),
          label: t(`country.${other}`),
          country: other,
        }))
        .sort((a, b) => a.label.localeCompare(b.label, language))
    : [];

  return (
    <DetailPage
      trail={trail}
      locale={locale}
      quickAnswer={hasAnswers(locale) ? calculatorAnswer(calculator, ctx, locale, lockCountry ? ruleYear ?? COUNTRIES[country].fiscalYear.label : undefined) : undefined}
      canonicalPath={lockCountry ? countryToolPath(locale, country, canonicalCountryToolSlug(calculator.slug, country)) : undefined}
      appCategory={APP_CATEGORY[calculator.category] ?? "UtilitiesApplication"}
      sources={[...reviewSources, ...(health?.sources ?? [])]}
      breadcrumbLabel={t("a11y.breadcrumb")}
      header={{
        visual: itemVisual("calculators", calculator.category, calculator.slug),
        eyebrow: t(categoryKey("calculators", calculator.category)),
        title: searchCopy?.title ?? (lockCountry
          ? t("country.tool.title", { country: t(`country.${country}`), tool: t(calculator.titleKey, params) })
          : t(calculator.titleKey, params)),
        description: searchCopy?.description ?? t(calculator.descKey, params),
        note:
          relevance === "none" ? null : (
            // Say what the country actually changes here. Claiming a BMI
            // follows a country's rules for a tax year would be simply untrue.
            <>
              <CalculatorCountryNote relevance={relevance} lockedCountry={lockCountry ? country : undefined} supportedCountries={calculator.countries} year={review?.kind !== "formula" ? ruleYear : undefined} />
            </>
          ),
      }}
      howItWorks={
        replacement || hasInterpretation(calculator.slug) || explanationKeys?.length || explanationFormula
          ? {
              title: t("calc.howItWorks"),
              body: (
                <div className="space-y-3">
                  {method ? <p className="text-sm leading-relaxed text-muted">{method}</p> : null}
                  {replacement?.country === "it" && ["income-tax", "salary"].includes(calculator.slug) ? (
                    <ol className="list-decimal space-y-3 ps-5 text-sm leading-relaxed text-muted">
                      {[1, 2, 3].map(step => <li key={step}>{t(`review.method.it.${step}`)}</li>)}
                    </ol>
                  ) : null}
                  {explanationKeys?.map((key) => (
                    <p key={key} className="text-sm leading-relaxed text-muted">
                      {t(key, params)}
                    </p>
                  ))}
                  {explanationFormula ? (
                    // The same presentation as a guide's formula block.
                    <div className="pt-2">
                      <h3 className="mb-3 text-base font-bold">{t("calc.formula")}</h3>
                      <p className="result-box tabular text-base font-bold sm:text-lg">
                        {explanationFormula.expression}
                      </p>
                      <dl className="mt-4 divide-y divide-border border-t border-border">
                        {explanationFormula.variables.map((variable) => (
                          <div key={variable.symbol} className="flex gap-4 py-2.5">
                            <dt className="tabular w-8 shrink-0 font-semibold text-primary">
                              {variable.symbol}
                            </dt>
                            <dd className="text-sm text-muted">{t(variable.key, params)}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ) : null}
                  <Interpretation slug={calculator.slug} ctx={ctx} />
                  <BodyFatMethod slug={calculator.slug} t={t} />
                  <WorkedExample calculator={calculator} ctx={ctx} omitNoteKey={replacement?.scopeKey ?? (review ? reviewScopeKey(calculator.slug, country) : undefined)} />
                  <LoanComparison calculator={calculator} ctx={ctx} />
                  <RetirementComparison calculator={calculator} ctx={ctx} />
                  {relevance === "rules" && !review ? <p className="rounded-md border border-border p-4 text-sm text-muted">{t("quality.unreviewed")}</p> : null}
                  {review ? <aside id="rule-sources" className="scroll-mt-28 rounded-md border border-border p-4">
                    <h3 className="font-semibold">{t("calc.sources")}</h3>
                    {review.kind !== "formula" ? <p className="mt-1 text-sm text-muted">{t("calc.ruleReview", { period: displayedPeriod ?? review.period, revision: review.revision, date: longDate(locale, review.reviewed) })}</p> : null}
                    <div className="text-muted"><h4 className="mt-3 font-semibold">{t("quality.limits")}</h4><ScopeList text={t(reviewScopeKey(calculator.slug, country))} language={language} /></div>
                    <ul className="mt-3 space-y-2 text-sm">{reviewSources.map(source => <li key={source}><a className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]" href={source} target="_blank" rel="noreferrer">{sourceLabel(source)}</a></li>)}</ul>
                  </aside> : null}
                  {health ? <aside className="rounded-md border border-border p-4">
                    <h3 className="font-semibold">{t("calc.sources")}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t(health.scopeKey)}</p>
                    <ul className="mt-3 space-y-2 text-sm">{health.sources.map(source => <li key={source}><a className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]" href={source} target="_blank" rel="noreferrer">{sourceLabel(source)}</a></li>)}</ul>
                  </aside> : null}
                </div>
              ),
            }
          : undefined
      }
      faq={
        faqItems.length
          ? {
              title: t("calc.faq"),
              items: faqItems,
            }
          : undefined
      }
      guides={{
        title: t("calc.guides"),
        // Guides link a country tool as "countries", a subject calculator as "calculators".
        items: guideLinksFor(locale, t, lockCountry ? "countries" : "calculators", calculator.slug),
      }}
      elsewhere={{ title: t("calc.elsewhere"), items: elsewhere }}
      related={{
        title: t("calc.related"),
        items: related,
        viewAll: {
          href: categoryPath(locale, "calculators", calculator.category),
          label: t("common.viewAll"),
        },
      }}
      cta={calculatorsCta(t, locale)}
    >
      <CalculatorEntry
        engineGroup={CALCULATOR_METADATA.find(item => item.slug === calculator.slug)?.engineGroup}
        slug={calculator.slug}
        lockedCountry={lockCountry ? country : undefined}
        allowedCountries={calculator.countries}
      />
    </DetailPage>
  );
}

/**
 * Related tools: the ones the definition names first, then (on a country tool)
 * that country's other tools, then others in the same category, then anything
 * else the country offers. Ordering this way keeps the most relevant links at
 * the top where they are actually followed.
 */
function relatedTo(calculator: CalculatorDef, country: CountryCode, countryTool: boolean) {
  const available = calculatorsFor(country).filter((item) => item.slug !== calculator.slug);
  const named = (calculator.relatedCalculators ?? [])
    .map((slug) => available.find((item) => item.slug === slug))
    .filter((item): item is CalculatorDef => Boolean(item));

  const sameCountry = countryTool
    ? available.filter((item) => item.isCountrySpecific && !named.includes(item))
    : [];
  const sameCategory = available.filter(
    (item) =>
      item.category === calculator.category && !named.includes(item) && !sameCountry.includes(item),
  );
  const rest = available.filter(
    (item) => !named.includes(item) && !sameCountry.includes(item) && !sameCategory.includes(item),
  );

  return [...named, ...sameCountry, ...sameCategory, ...rest];
}
