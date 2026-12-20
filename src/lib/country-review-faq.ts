import type { TranslateFn } from "@/lib/i18n/core";
import { sourceLabel } from "@/lib/source-label";

export type ReviewFaq = {
  id: string; question: string; answer: string;
  references?: { name: string; url: string }[];
  sourceLink?: { href: string; label: string };
};

/** Reuse the published model's scope and period, without inferring current rules. */
export function countryReviewFaqs({ t, country, calculator, period, scope, sources = [] }: {
  t: TranslateFn;
  country: string;
  calculator: string;
  period?: string;
  scope?: string;
  sources?: readonly string[];
}): ReviewFaq[] {
  if (!period?.trim() || !scope?.trim()) return [];
  const params = { country, calculator, period };
  const references = [...new Set(sources)].map(url => ({ name: sourceLabel(url), url }));
  const evidence = references.length ? { references, sourceLink: { href: "#rule-sources", label: t("calc.sources") } } : {};
  return [
    { id: "review-period", question: t("review.faq.period.q", params), answer: t("review.faq.period.a", params), ...evidence },
    { id: "review-scope", question: t("review.faq.scope.q", params), answer: scope, ...evidence },
  ];
}
