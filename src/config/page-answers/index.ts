import "server-only";

import type { LocaleCode } from "@/config/locales";
import deDE from "./de-de.json";
import enGB from "./en-gb.json";
import enUS from "./en-us.json";
import esES from "./es-es.json";
import frFR from "./fr-fr.json";
import itIT from "./it-it.json";
import nlNL from "./nl-nl.json";
import ptBR from "./pt-br.json";
import ruRU from "./ru-ru.json";
import trTR from "./tr-tr.json";
import jaJP from "./ja-jp.json";
import zhCN from "./zh-cn.json";
import sources from "./sources.json";

export type AnswerFaq = { question: string; answer: string };
export type AnswerTable = { caption: string; columns: string[]; rows: string[][] };
export type AnswerBar = { label: string; value: number; display: string };

export type PageAnswer = {
  answer?: string;
  method?: string;
  faq?: AnswerFaq[];
  table?: AnswerTable;
  figure?: { caption: string; bars: AnswerBar[] };
  /** Date (YYYY-MM-DD) this page's own content last changed, if later than ANSWERS_UPDATED. */
  updated?: string;
};

export type AnswerSource = { name: string; href: string };

export type AnswerLocale = "en-US" | "en-GB" | "de-DE" | "fr-FR" | "es-ES" | "it-IT" | "nl-NL" | "pt-BR" | "ru-RU" | "tr-TR" | "ja-JP" | "zh-CN";

const ANSWERS: Record<AnswerLocale, Record<string, PageAnswer>> = {
  "en-US": enUS,
  "en-GB": enGB,
  "de-DE": deDE,
  "fr-FR": frFR,
  "es-ES": esES,
  "it-IT": itIT,
  "nl-NL": nlNL,
  "pt-BR": ptBR,
  "ru-RU": ruRU,
  "tr-TR": trTR,
  "ja-JP": jaJP,
  "zh-CN": zhCN,
};

const SOURCE_KEY = { "en-US": "us", "en-GB": "gb", "de-DE": "de", "fr-FR": "fr", "es-ES": "es", "it-IT": "it", "nl-NL": "nl", "pt-BR": "br", "ru-RU": "ru", "tr-TR": "tr", "ja-JP": "jp", "zh-CN": "cn" } as const;

export const ANSWERS_UPDATED = "2026-12-24";

/** Country tools: the comparison table was added on this date. */
const COUNTRY_TOOLS_UPDATED = "2026-12-25";

export function hasAnswers(locale: LocaleCode): locale is AnswerLocale {
  return locale in ANSWERS;
}

export function pageAnswer(locale: LocaleCode, path: string): PageAnswer | undefined {
  return hasAnswers(locale) ? ANSWERS[locale][path.slice(path.indexOf("/", 1))] : undefined;
}

export function answerSources(locale: LocaleCode, path: string): AnswerSource[] {
  if (!hasAnswers(locale)) return [];
  const entry = (sources as Record<string, Partial<Record<"all" | (typeof SOURCE_KEY)[AnswerLocale], AnswerSource[]>>>)[
    path.slice(path.indexOf("/", 1))
  ];
  if (!entry) return [];
  const local = entry[SOURCE_KEY[locale]] ?? [];
  const shared = locale.startsWith("en") || !local.length ? entry.all ?? [] : [];
  return [...shared, ...local];
}

export function hasLocalSources(locale: LocaleCode, path: string): boolean {
  if (!hasAnswers(locale) || locale.startsWith("en")) return false;
  return Boolean((sources as Record<string, Record<string, unknown>>)[path.slice(path.indexOf("/", 1))]?.[SOURCE_KEY[locale]]);
}

export function answersUpdated(locale: LocaleCode, path: string): string | undefined {
  if (!hasAnswers(locale)) return undefined;
  const [, section, ...rest] = path.split("/").filter(Boolean);
  const detail = section === "converters" ? rest.length >= 1 : ["calculators", "tools", "charts", "countries"].includes(section) && rest.length === 2;
  if (!detail) return undefined;
  return pageAnswer(locale, path)?.updated ?? (section === "countries" ? COUNTRY_TOOLS_UPDATED : ANSWERS_UPDATED);
}
