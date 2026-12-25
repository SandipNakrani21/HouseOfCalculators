import type { Section } from "@/config/categories";
import type { CountryCode } from "@/config/countries";
import { canonicalCountryToolSlug } from "@/config/calculators/canonical-slug";
import { LOCALES, type LocaleCode } from "@/config/locales";
import { SITE_ORIGIN } from "@/config/site";

export function localeHome(locale: LocaleCode): string {
  return `/${LOCALES[locale].path}`;
}

export function sectionPath(locale: LocaleCode, section: Section): string {
  return `${localeHome(locale)}/${section}`;
}

export function categoryPath(
  locale: LocaleCode,
  section: Section,
  category: string,
): string {
  return `${sectionPath(locale, section)}/${category}`;
}

export function contentPath(
  locale: LocaleCode,
  section: Section,
  category: string,
  slug: string,
): string {
  return `${categoryPath(locale, section, category)}/${slug}`;
}

export function countryPath(locale: LocaleCode, country: CountryCode): string {
  return `${sectionPath(locale, "countries")}/${country}`;
}

export function countryToolPath(
  locale: LocaleCode,
  country: CountryCode,
  slug: string,
): string {
  return `${countryPath(locale, country)}/${canonicalCountryToolSlug(slug, country)}`;
}

export function calculatorPath(
  locale: LocaleCode,
  calculator: { slug: string; category: string; isCountrySpecific?: boolean },
  country: CountryCode,
): string {
  return calculator.isCountrySpecific
    ? countryToolPath(locale, country, calculator.slug)
    : contentPath(locale, "calculators", calculator.category, calculator.slug);
}

export function swapLocale(pathname: string, next: LocaleCode): string {
  const segments = pathname.split("/").filter(Boolean);
  segments[0] = LOCALES[next].path;
  return `/${segments.join("/")}`;
}

export function absoluteUrl(path: string): string {
  const base = siteUrl();
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function siteUrl(): string {
  return SITE_ORIGIN;
}
