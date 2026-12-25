import type { Metadata } from "next";

import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_CODES,
  type LocaleCode,
} from "@/config/locales";
import { COUNTRIES, type CountryCode } from "@/config/countries";
import { LANGUAGES, type LanguageCode } from "@/config/languages";
import { OPERATOR, OPERATOR_ENTITY_TYPE, OPERATOR_PROFILE_URLS } from "@/config/legal/definitions";
import { reviewerFor } from "@/config/reviewers";
import { SOCIAL_LINKS } from "@/config/site";
import { isLanguageReady } from "@/lib/i18n";
import { absoluteUrl, swapLocale } from "@/lib/routes";
import { TITLE_WIDTH, searchTitle, textWidth } from "@/lib/search-copy";
import { sourceLabel } from "@/lib/source-label";

export function isLocaleReady(locale: LocaleCode): boolean {
  return isLanguageReady(LOCALES[locale].language);
}

export function readyLocales(): LocaleCode[] {
  return LOCALE_CODES.filter(isLocaleReady);
}

export function calculatorLocales(calculator: { countries: readonly CountryCode[] }): LocaleCode[] {
  return readyLocales().filter((code) => calculator.countries.includes(LOCALES[code].defaultCountry));
}

export const SITE_NAME = "The Calculators House";

const BRAND_SUFFIX = ` | ${SITE_NAME}`;

const OG_IMAGE = absoluteUrl("/opengraph-image");

type MetaInput = {
  locale: LocaleCode;
  path: string;
  title: string;
  taxName?: string;
  description: string;
  availableIn?: LocaleCode[];
  noindex?: boolean;
  type?: "website" | "article";
  image?: { url: string; width: number; height: number };
  articleDates?: { published: string; modified: string };
};

export function buildMetadata({
  locale,
  path,
  title: pageTitle,
  taxName,
  description,
  availableIn,
  noindex,
  type = "website",
  image,
  articleDates,
}: MetaInput): Metadata {
  const alternates = (availableIn ?? readyLocales()).filter(isLocaleReady);
  const languages = hreflangAlternates(path, alternates);

  const canonical = absoluteUrl(path);
  const title = searchTitle(locale, path, taxName) ?? pageTitle;

  const fullDescription = description.trim();

  return {
    title: textWidth(title) + BRAND_SUFFIX.length > TITLE_WIDTH ? { absolute: title } : title,
    description: fullDescription,
    alternates: { canonical, languages },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type,
      title,
      description: fullDescription,
      url: canonical,
      siteName: SITE_NAME,
      locale: ogLocale(locale),
      alternateLocale: alternates.filter((code) => code !== locale).map(ogLocale),
      images: [image ? { ...image, alt: title } : { url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
      ...(type === "article" && articleDates ? {
        publishedTime: articleDates.published,
        modifiedTime: articleDates.modified,
      } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: fullDescription,
      images: [image?.url ?? OG_IMAGE],
    },
  };
}

export function hreflangAlternates(path: string, alternates: LocaleCode[] = readyLocales()): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const code of alternates) {
    languages[code] = absoluteUrl(swapLocale(path, code));
  }
  const byLanguage = new Map<string, LocaleCode[]>();
  for (const code of alternates) {
    const language = LOCALES[code].language;
    byLanguage.set(language, [...(byLanguage.get(language) ?? []), code]);
  }
  for (const [language, codes] of byLanguage) {
    const primary = codes.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : codes[0];
    languages[LANGUAGES[language as LanguageCode].intlTag.split("-")[0]] = absoluteUrl(swapLocale(path, primary));
  }
  if (alternates.includes(DEFAULT_LOCALE)) {
    languages["x-default"] = absoluteUrl(swapLocale(path, DEFAULT_LOCALE));
  }
  return languages;
}

function ogLocale(locale: LocaleCode): string {
  return locale.replace("-", "_");
}

function websiteId(locale: LocaleCode): string {
  return absoluteUrl(`/${LOCALES[locale].path}#website`);
}

export function jsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const ORG_ID = absoluteUrl("/#organization");
const OPERATOR_ID = absoluteUrl("/#operator");

function identityUrls(values: string[]): string[] {
  return [...new Set(values.flatMap((value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? [url.href] : [];
    } catch {
      return [];
    }
  }))];
}

function operatorSchema(): Record<string, unknown> | undefined {
  if (!OPERATOR.entity) return undefined;
  const profiles = identityUrls(OPERATOR_PROFILE_URLS);
  return {
    "@type": OPERATOR_ENTITY_TYPE,
    "@id": OPERATOR_ID,
    name: OPERATOR.entity,
    url: absoluteUrl(`/${LOCALES[DEFAULT_LOCALE].path}/about`),
    ...(profiles.length ? { sameAs: profiles } : {}),
  };
}

export function authorRef(): Record<string, unknown> {
  return operatorSchema() ?? publisherRef();
}

export function publisherRef(): Record<string, unknown> {
  return { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: absoluteUrl("/") };
}

export function organizationSchema(): Record<string, unknown> {
  const profiles = identityUrls(SOCIAL_LINKS.map(({ url }) => url));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    ...(OPERATOR_ENTITY_TYPE === "Organization" && OPERATOR.entity ? { legalName: OPERATOR.entity } : {}),
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
    slogan: "Every Calculation. One Global Home.",
    publishingPrinciples: absoluteUrl(`/${LOCALES[DEFAULT_LOCALE].path}/editorial-policy`),
    correctionsPolicy: absoluteUrl(`/${LOCALES[DEFAULT_LOCALE].path}/about#corrections`),
    ...(profiles.length ? { sameAs: profiles } : {}),
    knowsLanguage: readyLocales(),
    description:
      "Free calculators, converters and guides that follow each country's currency, units and rules. Every calculation runs on the visitor's device.",
    ...(OPERATOR.email
      ? { email: OPERATOR.email, contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: OPERATOR.email } }
      : {}),
  };
}

export function websiteSchema(locale: LocaleCode): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(locale),
    name: SITE_NAME,
    url: absoluteUrl(`/${LOCALES[locale].path}`),
    inLanguage: locale,
    workTranslation: readyLocales()
      .filter((code) => code !== locale)
      .map((code) => ({ "@id": websiteId(code) })),
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({
  type = "WebPage",
  name,
  description,
  path,
  locale,
  dateModified,
  sources = [],
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage";
  name: string;
  description: string;
  path: string;
  locale: LocaleCode;
  dateModified?: string;
  sources?: readonly string[];
}): Record<string, unknown> {
  const operator = type === "AboutPage" ? operatorSchema() : undefined;
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: locale,
    isPartOf: { "@id": websiteId(locale) },
    publisher: publisherRef(),
    ...maintained(locale, path, dateModified),
    ...citations(sources),
    ...(type === "AboutPage" ? { about: [publisherRef(), ...(operator ? [operator] : [])] } : {}),
  };
}

export function collectionPageSchema({
  name,
  description,
  path,
  locale,
  items,
}: {
  name: string;
  description: string;
  path: string;
  locale: LocaleCode;
  items: { name: string; path: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: locale,
    isPartOf: { "@id": websiteId(locale) },
    publisher: publisherRef(),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}

export function breadcrumbSchema(
  trail: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqSchema(
  items: { question: string; answer: string; references?: { name: string; url: string }[] }[],
  locale: LocaleCode,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer", text: item.answer,
        ...(item.references?.length ? { citation: item.references.map(({ name, url }) => ({ "@type": "WebPage", name, url })) } : {}),
      },
    })),
  };
}

export function webApplicationSchema({
  name,
  description,
  path,
  locale,
  category = "UtilitiesApplication",
  sources = [],
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  locale: LocaleCode;
  dateModified?: string;
  category?: string;
  sources?: readonly string[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${absoluteUrl(path)}#application`,
    name,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    inLanguage: locale,
    applicationCategory: category,
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: COUNTRIES[LOCALES[locale].defaultCountry].currency.code },
    isPartOf: { "@id": websiteId(locale) },
    publisher: publisherRef(),
    ...maintained(locale, path, dateModified),
    ...citations(sources),
  };
}

function citations(sources: readonly string[]): Record<string, unknown> {
  return sources.length
    ? { citation: [...new Set(sources)].map((url) => ({ "@type": "WebPage", name: sourceLabel(url), url })) }
    : {};
}

function maintained(locale: LocaleCode, path: string, dateModified: string | undefined): Record<string, unknown> {
  if (!dateModified) return {};
  const operator = operatorSchema();
  const reviewer = reviewerFor(locale, path);
  return {
    dateModified,
    ...(operator ? { maintainer: operator } : {}),
    ...(reviewer
      ? {
          review: {
            "@type": "Review",
            reviewAspect: "Content accuracy",
            datePublished: reviewer.reviewed,
            author: { "@type": "Person", name: reviewer.name, jobTitle: reviewer.qualification, sameAs: reviewer.profile },
          },
        }
      : {}),
  };
}
