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

/**
 * A locale ships once its dictionary covers enough of the site. Gating here as
 * well as in the picker keeps unfinished locales out of hreflang and sitemaps,
 * so search engines are never pointed at a half-translated page.
 */
export function isLocaleReady(locale: LocaleCode): boolean {
  return isLanguageReady(LOCALES[locale].language);
}

export function readyLocales(): LocaleCode[] {
  return LOCALE_CODES.filter(isLocaleReady);
}

/**
 * The locales a subject calculator is offered in: those whose home country it
 * covers, the same rule the listings follow. A tip calculator is set up for
 * the countries that tip, so the German site neither lists nor indexes it.
 */
export function calculatorLocales(calculator: { countries: readonly CountryCode[] }): LocaleCode[] {
  return readyLocales().filter((code) => calculator.countries.includes(LOCALES[code].defaultCountry));
}

export const SITE_NAME = "The Calculators House";

/** Optional branding budget; search snippets are measured in pixels, not characters. */
const BRAND_SUFFIX = ` | ${SITE_NAME}`;

/** The generated share card. Next serves it from this root-level route. */
const OG_IMAGE = absoluteUrl("/opengraph-image");

type MetaInput = {
  locale: LocaleCode;
  /** Path within the locale, e.g. `/en-us/calculators/finance/mortgage`. */
  path: string;
  /** Used unless lib/search-titles has a title written for this page. */
  title: string;
  /** The local name of the consumption tax, for titles that mention it. */
  taxName?: string;
  description: string;
  /** Locales this page exists in. Defaults to every ready locale. */
  availableIn?: LocaleCode[];
  /** Search should not index thin or duplicated states. */
  noindex?: boolean;
  type?: "website" | "article";
  /** The page's own share image (absolute URL and size); defaults to the site card. */
  image?: { url: string; width: number; height: number };
  /** Actual editorial dates for article pages; never the build time. */
  articleDates?: { published: string; modified: string };
};

/**
 * Canonical, hreflang, Open Graph and Twitter metadata for one page.
 *
 * Every localized version references itself and all its alternates, which is
 * what Google asks for, and `x-default` points at the default locale so an
 * unmatched visitor has somewhere defined to land.
 */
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

  // Use the page's own summary. Search engines have no minimum description
  // length; padding a short summary with site-wide promises adds no detail.
  const fullDescription = description.trim();

  return {
    // Preserve the full topic. Omit optional branding when it would exceed
    // our editorial budget; this is not a search-engine character limit.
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
      // The other market versions of this page (en_GB beside en_US).
      alternateLocale: alternates.filter((code) => code !== locale).map(ogLocale),
      // Named explicitly rather than left to the file convention: setting
      // `openGraph` here replaces it wholesale, so without this every page
      // would be shared with no preview image at all.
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

/**
 * hreflang for one page, used by both the page head and the sitemap so the two
 * always agree:
 *
 *   en-US, en-GB   each market version, spelt and priced for that market
 *   en             a language-only fallback for English readers elsewhere
 *                  (Australia, India, ...), pointing at the language's
 *                  primary locale - the default locale where it shares the
 *                  language, otherwise the first ready one
 *   x-default      where to send anyone else
 */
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
    if (codes.length < 2) continue;
    const primary = codes.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : codes[0];
    languages[LANGUAGES[language as LanguageCode].intlTag.split("-")[0]] = absoluteUrl(swapLocale(path, primary));
  }
  if (alternates.includes(DEFAULT_LOCALE)) {
    languages["x-default"] = absoluteUrl(swapLocale(path, DEFAULT_LOCALE));
  }
  return languages;
}

/** Open Graph writes locales with an underscore: en_US. */
function ogLocale(locale: LocaleCode): string {
  return locale.replace("-", "_");
}

/** Each locale's site is its own WebSite entity, in its own language. */
function websiteId(locale: LocaleCode): string {
  return absoluteUrl(`/${LOCALES[locale].path}#website`);
}

/** JSON-LD helper: renders nothing visible, just the script tag. */
export function jsonLd(data: Record<string, unknown>): string {
  // Angle brackets are escaped so a stray `</script>` in data cannot break out.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * One Organization entity for the whole site, identified by `@id`. Every
 * other block (WebSite, WebApplication, Article, WebPage) points at it rather
 * than describing the publisher afresh, so search and answer engines see one
 * consistent business behind every page.
 */
const ORG_ID = absoluteUrl("/#organization");
const OPERATOR_ID = absoluteUrl("/#operator");

/** Configuration must contain verified identities; syntax alone proves no ownership. */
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

/** Mirrors the publisher named visibly on About, without claiming article authorship. */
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
    publishingPrinciples: absoluteUrl(`/${LOCALES[DEFAULT_LOCALE].path}/about#how-we-check`),
    correctionsPolicy: absoluteUrl(`/${LOCALES[DEFAULT_LOCALE].path}/about#corrections`),
    ...(profiles.length ? { sameAs: profiles } : {}),
    knowsLanguage: readyLocales(),
    description:
      "Free calculators, converters and guides that follow each country's currency, units and rules. Every calculation runs on the visitor's device.",
    // Only once the operator has published a contact address (legal/definitions).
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
    // The same site in its other languages and markets.
    workTranslation: readyLocales()
      .filter((code) => code !== locale)
      .map((code) => ({ "@id": websiteId(code) })),
    publisher: { "@id": ORG_ID },
  };
}

/**
 * A plain page (legal pages, reference tables): what it is, which site it
 * belongs to and who publishes it. `type` narrows it where schema.org has a
 * better word: AboutPage, ContactPage.
 */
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

/**
 * A section or category page: a collection whose main entity is the list of
 * pages it links to, in the order shown.
 */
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

/**
 * FAQ markup for questions actually answered on the page. It describes the
 * visible content; it does not guarantee a search feature or AI citation.
 */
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

/**
 * A calculator, converter or tool described as a free web application: what
 * it is, what it does, that it runs in any browser and costs nothing.
 */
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
  /** The date shown on the page, where it shows one. */
  dateModified?: string;
  /** A schema.org application category, e.g. "FinanceApplication". */
  category?: string;
  /** The same source links displayed beside the calculator's explanation. */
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
    // Free, stated in the currency of the locale's market.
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

/** The update date and named maintainer, both visible beside the quick answer. */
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
