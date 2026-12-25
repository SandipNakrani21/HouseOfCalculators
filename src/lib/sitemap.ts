import { CALCULATORS } from "@/config/calculators";
import { ruleReview } from "@/config/calculators/provenance";
import { canonicalCountryToolSlug } from "@/config/calculators/publication";
import {
  CALCULATOR_CATEGORIES,
  SECTIONS,
  type Section,
} from "@/config/categories";
import { CONVERTERS, pairSlug } from "@/config/converters/definitions";
import { COUNTRY_CODES } from "@/config/countries";
import { TOOLS } from "@/config/tools/definitions";
import { CHART_CATEGORIES, GUIDE_CATEGORIES, TOOL_CATEGORIES } from "@/config/categories";
import { CHARTS } from "@/config/charts/definitions";
import { GUIDES } from "@/config/guides/definitions";
import { LEGAL_PAGES } from "@/config/legal/definitions";
import {
  absoluteUrl,
  categoryPath,
  contentPath,
  countryPath,
  countryToolPath,
  localeHome,
  sectionPath,
} from "@/lib/routes";
import { LOCALES, type LocaleCode } from "@/config/locales";
import { calculatorLocales, hreflangAlternates, readyLocales } from "@/lib/seo";
import { answersUpdated } from "@/config/page-answers";
import { PRIORITY_PAGES_UPDATED, priorityPages } from "@/config/priority-pages";
import { pageLearning } from "@/config/page-learning";
import { guideDates } from "@/lib/guide-dates";

export type SitemapEntry = {
  url: string;
  lastModified?: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
  /** hreflang code -> URL, the same set the page head declares (lib/seo). */
  languages: Record<string, string>;
};

/** The day every country hub gained its rule periods, review dates and sources. */
const COUNTRY_HUBS_UPDATED = "2026-12-23";

/**
 * Every indexable page of one locale, with `languages` on each entry so the
 * localized versions are declared here as well as in the page head. Served as
 * one sitemap per locale under /sitemaps/, listed by the index at /sitemap.xml.
 *
 * Sections that have no content yet are left out rather than listed as empty
 * pages. Nothing is added to the sitemap that a visitor could not use.
 */
export function sitemapEntries(locale: LocaleCode): SitemapEntry[] {
  const locales = readyLocales();
  const entries: SitemapEntry[] = [];

  // Use genuine editorial/model review dates, including the homepage discovery update.
  // Stamping every URL with the build time tells search engines that all 700
  // pages changed on every deploy, and they learn to ignore the field.
  const add = (
    path: string,
    priority: number,
    frequency: "daily" | "weekly" | "monthly",
    lastModified?: string,
    /** The locales this page is offered in, when not all of them. */
    offeredIn: LocaleCode[] = locales,
  ) => {
    const modified = [lastModified, answersUpdated(locale, path)].filter(Boolean).sort().at(-1);
    entries.push({
      url: absoluteUrl(path),
      ...(modified ? { lastModified: modified } : {}),
      changeFrequency: frequency,
      priority,
      languages: hreflangAlternates(path, offeredIn),
    });
  };

  // Sections that currently hold content. Empty ones are excluded until they do.
  const liveSections: Section[] = SECTIONS.filter((section) =>
    ["calculators", "converters", "tools", "charts", "guides", "countries"].includes(section),
  );

  const priorityUpdated = priorityPages(locale) ? PRIORITY_PAGES_UPDATED : undefined;
  add(localeHome(locale), 1, "weekly", priorityUpdated ?? "2026-12-09");

  for (const section of liveSections) {
    add(sectionPath(locale, section), 0.8, "weekly", section === "calculators" ? priorityUpdated : undefined);
  }

  for (const category of CALCULATOR_CATEGORIES) {
    if (!CALCULATORS.some((calc) => !calc.isCountrySpecific && calc.category === category)) {
      continue;
    }
    add(categoryPath(locale, "calculators", category), 0.7, "monthly");
  }

  for (const calc of CALCULATORS) {
    if (calc.isCountrySpecific) continue;
    const offeredIn = calculatorLocales(calc);
    if (!offeredIn.includes(locale)) continue;
    add(contentPath(locale, "calculators", calc.category, calc.slug), 0.9, "monthly", pageLearning(contentPath(locale, "calculators", calc.category, calc.slug))?.reviewed ?? (calc.slug === "area" ? "2026-12-08" : undefined), offeredIn);
  }

  for (const converter of CONVERTERS) {
    add(categoryPath(locale, "converters", converter.category), 0.8, "monthly");
    for (const [from, to] of converter.featuredPairs) {
      add(
        contentPath(locale, "converters", converter.category, pairSlug(converter, from, to)),
        0.7,
        "monthly",
      );
    }
  }

  for (const category of TOOL_CATEGORIES) {
    add(categoryPath(locale, "tools", category), 0.7, "monthly");
  }

  for (const tool of TOOLS) {
    add(contentPath(locale, "tools", tool.category, tool.slug), 0.8, "monthly");
  }

  for (const category of CHART_CATEGORIES) {
    add(categoryPath(locale, "charts", category), 0.7, "monthly");
  }

  for (const chart of CHARTS) {
    add(contentPath(locale, "charts", chart.category, chart.slug), 0.8, "monthly");
  }

  for (const category of GUIDE_CATEGORIES) {
    add(categoryPath(locale, "guides", category), 0.7, "monthly");
  }

  for (const guide of GUIDES) {
    const path = contentPath(locale, "guides", guide.category, guide.slug);
    add(path, 0.8, "monthly", guideDates(guide, path).modified);
  }

  for (const country of COUNTRY_CODES) {
    if (CALCULATORS.some(calc => calc.isCountrySpecific && calc.countries.includes(country) && ruleReview(calc.slug, country))) {
      add(countryPath(locale, country), 0.7, "monthly", COUNTRY_HUBS_UPDATED);
    }
  }

  // Listed so they are indexable and discoverable, but low priority: they
  // exist to be found when looked for, not to compete with the tools.
  for (const page of LEGAL_PAGES) {
    add(`${localeHome(locale)}/${page.slug}`, 0.3, "monthly", page.updated);
  }

  for (const calc of CALCULATORS) {
    if (!calc.isCountrySpecific) continue;
    for (const country of calc.countries) {
      // Editorial publication gate, not a claim that Google requires citations.
      if (!ruleReview(calc.slug, country)) continue;
      if (canonicalCountryToolSlug(calc.slug, country) !== calc.slug) continue;
      add(countryToolPath(locale, country, calc.slug), 0.9, "monthly", ruleReview(calc.slug, country)?.reviewed);
    }
  }

  return entries;
}


const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Where one locale's sitemap lives, e.g. /sitemaps/en-us.xml. */
export function localeSitemapPath(locale: LocaleCode): string {
  return `/sitemaps/${LOCALES[locale].path}.xml`;
}

/** One locale's pages as a sitemaps.org urlset, with xhtml:link language alternates. */
export function localeSitemapXml(locale: LocaleCode): string {
  const urls = sitemapEntries(locale).map((entry) => {
    const alternates = Object.entries(entry.languages)
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(href)}" />`)
      .join("\n");
    return [
      "<url>",
      `<loc>${xmlEscape(entry.url)}</loc>`,
      alternates,
      entry.lastModified ? `<lastmod>${entry.lastModified}</lastmod>` : "",
      `<changefreq>${entry.changeFrequency}</changefreq>`,
      `<priority>${entry.priority}</priority>`,
      "</url>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

/** The index at /sitemap.xml: one child sitemap per ready locale. */
export function sitemapIndexXml(): string {
  const children = readyLocales().map(
    (locale) => {
      const latest = sitemapEntries(locale).flatMap(entry => entry.lastModified ? [entry.lastModified] : []).sort().at(-1);
      return `<sitemap><loc>${xmlEscape(absoluteUrl(localeSitemapPath(locale)))}</loc>${latest ? `<lastmod>${latest}</lastmod>` : ""}</sitemap>`;
    },
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...children,
    "</sitemapindex>",
    "",
  ].join("\n");
}
