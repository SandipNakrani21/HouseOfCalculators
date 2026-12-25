import "server-only";

import { LANGUAGE_CODES, type LanguageCode } from "@/config/languages";
import type { LocaleCode } from "@/config/locales";

import { translate, type Dictionary, type TranslateFn } from "./core";
import ar from "./dictionaries/ar.json";
import de from "./dictionaries/de.json";
import en from "./dictionaries/en.json";
import es from "./dictionaries/es.json";
import fr from "./dictionaries/fr.json";
import gu from "./dictionaries/gu.json";
import hi from "./dictionaries/hi.json";
import it from "./dictionaries/it.json";
import ja from "./dictionaries/ja.json";
import mr from "./dictionaries/mr.json";
import nl from "./dictionaries/nl.json";
import pt from "./dictionaries/pt.json";
import ru from "./dictionaries/ru.json";
import tr from "./dictionaries/tr.json";
import zh from "./dictionaries/zh.json";
import enGB from "./dictionaries/regional/en-GB.json";
import enUS from "./dictionaries/regional/en-US.json";

export * from "./core";

const RAW: Partial<Record<LanguageCode, Dictionary>> = {
  en,
  hi,
  gu,
  mr,
  es,
  ar,
  de,
  fr,
  pt,
  it,
  nl,
  ru,
  tr,
  ja,
  zh,
};

const MERGED = LANGUAGE_CODES.reduce(
  (all, code) => {
    const own = RAW[code] ?? {};
    const merged: Dictionary = { ...en, ...own };
    if (code !== "en") {
      for (const key of Object.keys(en)) {
        if (key.endsWith(".plural") && !(key in own)) delete merged[key];
      }
    }
    all[code] = merged;
    return all;
  },
  {} as Record<LanguageCode, Dictionary>,
);

const REGIONAL: Partial<Record<LocaleCode, Dictionary>> = {
  "en-US": enUS,
  "en-GB": enGB,
};

const BY_LOCALE = new Map<LocaleCode, Dictionary>();

export function getDictionary(lang: LanguageCode, locale?: LocaleCode): Dictionary {
  const base = MERGED[lang] ?? MERGED.en;
  const regional = locale ? REGIONAL[locale] : undefined;
  if (!locale || !regional) return base;
  let dict = BY_LOCALE.get(locale);
  if (!dict) {
    dict = { ...base, ...regional };
    BY_LOCALE.set(locale, dict);
  }
  return dict;
}

const SERVER_ONLY_KEY =
  /^(?:(?:calc|tool|chart|conv)\.[^.]+\.(?:faq|explain)(?:\.|$)|guide\.[^.]+\.(?!(?:title|desc)$)[^.]+|quality\.editorial|legal\.|review\.(?:method|faq)\.|country\.pl\.selection$)/;

const CLIENT_DICTIONARIES = new Map<string, Dictionary>();
const CLIENT_LEGAL_LABELS = new Set([
  "legal.privacy.title",
  "legal.link.googlePrivacy",
  "legal.cookies.analytics.title",
  "legal.cookies.analytics.1",
]);

export function getClientDictionary(lang: LanguageCode, locale?: LocaleCode): Dictionary {
  const cacheKey = `${lang}|${locale ?? ""}`;
  let dict = CLIENT_DICTIONARIES.get(cacheKey);
  if (!dict) {
    dict = Object.fromEntries(
      Object.entries(getDictionary(lang, locale)).filter(([key]) => CLIENT_LEGAL_LABELS.has(key) || !SERVER_ONLY_KEY.test(key)),
    );
    CLIENT_DICTIONARIES.set(cacheKey, dict);
  }
  return dict;
}

export function createTranslator(lang: LanguageCode, locale?: LocaleCode): TranslateFn {
  const dict = getDictionary(lang, locale);
  return (key, params) => translate(dict, key, params);
}

export const READINESS_THRESHOLD = 0.75;

const ENGLISH_KEYS = Object.keys(en);

export const LANGUAGE_COVERAGE = LANGUAGE_CODES.reduce(
  (all, code) => {
    const dict = RAW[code];
    const covered = dict ? ENGLISH_KEYS.filter((key) => key in dict).length : 0;
    all[code] = covered / ENGLISH_KEYS.length;
    return all;
  },
  {} as Record<LanguageCode, number>,
);

export function isLanguageReady(lang: LanguageCode): boolean {
  return lang === "en" || LANGUAGE_COVERAGE[lang] >= READINESS_THRESHOLD;
}
