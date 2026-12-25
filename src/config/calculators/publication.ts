import { ruleReview } from "./provenance";

export function isCalculatorPublished(calculator: { slug: string; isCountrySpecific?: boolean }, country: string): boolean {
  return !calculator.isCountrySpecific || Boolean(ruleReview(calculator.slug, country));
}

export { canonicalCountryToolSlug } from "./canonical-slug";
