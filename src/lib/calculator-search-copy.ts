import type { CountryCode } from "@/config/countries";
import type { LocaleCode } from "@/config/locales";
import type { TranslateFn } from "@/lib/i18n/core";

/** A compact source period for metadata; detailed scope stays on the page. */
export function calculatorMetadataPeriod(period: string): string {
  return period.match(/(?<!\d)(?:19|20)\d{2}(?:[–\/-](?:\d{4}|\d{2}))?\b/)?.[0] ?? period;
}

/** Translate source periods without changing their years, eligibility or geography. */
const REVIEW_PERIODS: [RegExp, string, string[]][] = [
  [/^(\d{4}) (?:full-year ordinary|ordinary full-year) employment$/, "fullYearEmployment", ["year"]],
  [/^Tax year\s*(\d{4}[–-]\d{2})$/, "taxYear", ["period"]],
  [/^(\d{4}) regular pay, 12 equal payments$/, "regularPay", ["year"]],
  [/^(\d{4}) single-person federal assessment$/, "federalSingle", ["year"]],
  [/^(\d{4}) wages \/ (\d{4}) assessment$/, "wagesAssessment", ["year", "assessment"]],
  [/^(\d{4}) wages \/ (\d{4}) tax scale$/, "wagesScale", ["year", "scale"]],
  [/^(\d{4}) income \/ (\d{4}) assessment$/, "incomeAssessment", ["year", "assessment"]],
  [/^(\d{4}); single resident$/, "singleResident", ["year"]],
  [/^(\d{4}); federal only$/, "federalOnly", ["year"]],
  [/^(\d{4}) gains \/ (\d{4}) assessment$/, "gainsAssessment", ["year", "assessment"]],
  [/^(\d{4}) ordinary securities$/, "securities", ["year"]],
  [/^(\d{4}) ordinary employee contributions$/, "employeeContributions", ["year"]],
  [/^(\d{4}) ordinary employee regime$/, "employeeRegime", ["year"]],
  [/^(\d{4}-\d{2}) to (\d{4}-\d{2}), Tokyo Kyokai Kenpo$/, "tokyo", ["from", "to"]],
  [/^(\d{4}) ordinary IMSS employee$/, "imss", ["year"]],
  [/^(\d{4}-\d{2}) to (\d{4}-\d{2}), Beijing$/, "beijing", ["from", "to"]],
  [/^(\d{4}(?:[–-]\d{2})?) default; optional (\d{4}(?:[–-]\d{2})?)$/, "defaultOptional", ["period", "previous"]],
  [/^(\d{4}) first eligibility; FRA (\d+); constant-value illustration$/, "eligibility", ["year", "age"]],
  [/^(\d{4}[–-]\d{2}); accumulation illustration$/, "accumulation", ["period"]],
  [/^(\d{4}); outside Quebec$/, "outsideQuebec", ["year"]],
  [/^(\d{4}); rates effective (\d{4}-\d{2}-\d{2})$/, "effectiveRates", ["year", "date"]],
  [/^(\d{4}) ordinary assessed church-income-tax surcharge$/, "churchSurcharge", ["year"]],
  [/^(\d{4}) Vienna Roman Catholic ordinary employee$/, "vienna", ["year"]],
  [/^(\d{4}) City of Zurich Reformed church$/, "zurich", ["year"]],
  [/^(\d{4}) full-year capped ruling$/, "cappedRuling", ["year"]],
  [/^(\d{4}); ordinary private employer$/, "privateEmployer", ["year"]],
  [/^(\d{4}) ordinary German employer annual cost$/, "germanEmployer", ["year"]],
  [/^(\d{4}) ordinary employer wage cost$/, "employerCost", ["year"]],
  [/^(\d{4}) selected half-year; optional historical\s*(\d{4})$/, "selectedHalfYear", ["year", "previous"]],
];

export function calculatorReviewPeriod(period: string | undefined, t: TranslateFn): string | undefined {
  if (!period) return period;
  for (const [pattern, key, names] of REVIEW_PERIODS) {
    const match = period.match(pattern);
    if (match) return t(`review.period.${key}`, Object.fromEntries(names.map((name, index) => [name, match[index + 1]])));
  }
  // Bare years and ranges need no translation; unknown source periods stay intact.
  return period;
}

/** The period inside a sentence such as "rules for {year}": the bare year, where the period is one. */
export function calculatorRuleYear(period: string | undefined, t: TranslateFn): string | undefined {
  if (!period || /^\d{4}-\d{2} to /.test(period)) return calculatorReviewPeriod(period, t);
  return calculatorMetadataPeriod(period);
}

/** Copy for the two exact pages reviewed against the October 2026 GSC exports. */
export function calculatorSearchCopy(
  locale: LocaleCode,
  slug: string,
  country: CountryCode,
  reviewedPeriod?: string,
): { title: string; metadataTitle: string; description: string } | undefined {
  if (locale !== "en-US") return undefined;

  if (slug === "loan" && country === "us") {
    return {
      title: "Loan Calculator",
      metadataTitle: "Loan Calculator – Monthly Payments & Total Interest",
      description:
        "Calculate monthly loan payments, total interest and an amortization schedule from your amount, fixed annual interest rate and loan term. Excludes fees.",
    };
  }

  if (slug === "income-tax" && country === "pl") {
    // Take the year from the reviewed model, never the current calendar date.
    const year = reviewedPeriod?.match(/^\d{4}\b/)?.[0];
    if (!year) return undefined;
    return {
      title: `Poland Income Tax Calculator ${year}`,
      metadataTitle: `Poland Income Tax Calculator ${year} – Employment PIT`,
      description:
        `Estimate ${year} Poland employment income tax (PIT) in PLN. Includes modeled employee deductions for single residents with one full-time, full-year local job.`,
    };
  }

  return undefined;
}
