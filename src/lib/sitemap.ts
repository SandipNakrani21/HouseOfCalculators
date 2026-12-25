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
import { HUB_NOTES_UPDATED, hubNote } from "@/config/hub-notes";

export type SitemapEntry = {
  url: string;
  lastModified?: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
  languages: Record<string, string>;
};

const COUNTRY_HUBS_UPDATED = "2026-12-23";

export function sitemapEntries(locale: LocaleCode): SitemapEntry[] {
  const locales = readyLocales();
  const entries: SitemapEntry[] = [];

  const add = (
    path: string,
    priority: number,
    frequency: "daily" | "weekly" | "monthly",
    lastModified?: string,
    offeredIn: LocaleCode[] = locales,
  ) => {
    const modified = [lastModified, answersUpdated(locale, path), hubNote(locale, path) ? HUB_NOTES_UPDATED : undefined].filter(Boolean).sort().at(-1);
    entries.push({
      url: absoluteUrl(path),
      ...(modified ? { lastModified: modified } : {}),
      changeFrequency: frequency,
      priority,
      languages: hreflangAlternates(path, offeredIn),
    });
  };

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

  for (const page of LEGAL_PAGES) {
    add(`${localeHome(locale)}/${page.slug}`, 0.3, "monthly", page.updated);
  }

  for (const calc of CALCULATORS) {
    if (!calc.isCountrySpecific) continue;
    for (const country of calc.countries) {
      if (!ruleReview(calc.slug, country)) continue;
      if (canonicalCountryToolSlug(calc.slug, country) !== calc.slug) continue;
      add(countryToolPath(locale, country, calc.slug), 0.9, "monthly", ruleReview(calc.slug, country)?.reviewed);
    }
  }

  return entries;
}

const xmlEscape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function localeSitemapPath(locale: LocaleCode): string {
  return `/sitemaps/${LOCALES[locale].path}.xml`;
}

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
