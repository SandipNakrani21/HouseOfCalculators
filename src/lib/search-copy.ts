import type { LocaleCode } from "@/config/locales";
import deDE from "@/lib/search-titles/de-de.json";
import enGB from "@/lib/search-titles/en-gb.json";
import enUS from "@/lib/search-titles/en-us.json";
import esES from "@/lib/search-titles/es-es.json";
import frFR from "@/lib/search-titles/fr-fr.json";
import itIT from "@/lib/search-titles/it-it.json";
import jaJP from "@/lib/search-titles/ja-jp.json";
import nlNL from "@/lib/search-titles/nl-nl.json";
import ptBR from "@/lib/search-titles/pt-br.json";
import ruRU from "@/lib/search-titles/ru-ru.json";
import trTR from "@/lib/search-titles/tr-tr.json";
import zhCN from "@/lib/search-titles/zh-cn.json";

/** Editorial budgets in Latin-character widths; search engines truncate by pixels. */
export const TITLE_WIDTH = 60;
const DESCRIPTION_WIDTH = 158;
const SHORT_DESCRIPTION = 110;
const VERY_SHORT_DESCRIPTION = 90;

/** Search-result titles, keyed by path within the locale. The page's H1 is separate. */
const TITLES: Partial<Record<LocaleCode, Record<string, string>>> = {
  "en-US": enUS,
  "en-GB": enGB,
  "de-DE": deDE,
  "fr-FR": frFR,
  "es-ES": esES,
  "pt-BR": ptBR,
  "ru-RU": ruRU,
  "tr-TR": trTR,
  "ja-JP": jaJP,
  "zh-CN": zhCN,
  "it-IT": itIT,
  "nl-NL": nlNL,
};

/** Full-width characters take about twice the space of Latin ones in a snippet. */
export function textWidth(text: string): number {
  let width = 0;
  for (const character of text) width += /[\u3000-\u9fff\uff00-\uffef]/.test(character) ? 2 : 1;
  return width;
}

/** `path` includes the locale, e.g. `/de-de/calculators/finance/loan`. */
export function searchTitle(locale: LocaleCode, path: string, taxName = ""): string | undefined {
  const key = path.slice(path.indexOf("/", 1));
  return TITLES[locale]?.[key]?.replace("{tax}", taxName);
}

/** Adds a specific detail to a title, unless the result would be cut off. */
export function titleWithDetail(locale: LocaleCode, title: string, detail: string | undefined): string {
  if (!detail || title.includes(detail)) return title;
  const fullWidth = locale === "ja-JP" || locale === "zh-CN";
  const joined = `${title}${fullWidth ? "：" : locale === "fr-FR" ? " : " : ": "}${detail}`;
  return textWidth(joined) <= TITLE_WIDTH ? joined : title;
}

/** As many of `parts` as fit after the title, e.g. the units a converter covers. */
export function fittingDetail(locale: LocaleCode, title: string, parts: string[]): string | undefined {
  for (let count = parts.length; count > 1; count--) {
    const detail = parts.slice(0, count).join(", ");
    if (titleWithDetail(locale, title, detail) !== title) return detail;
  }
  return undefined;
}

/** Drops whole sentences from the end of a description until `build` fits a search snippet. */
export function fitDescription(description: string, build: (description: string) => string): string {
  const sentences = description.match(/[^.!?。！？]+(?:[.!?](?=\d)[^.!?。！？]*)*[.!?。！？]+\s*/g) ?? [description];
  for (let count = sentences.length; count > 1; count--) {
    const text = build(sentences.slice(0, count).join("").trim());
    if (textWidth(text) <= DESCRIPTION_WIDTH) return text;
  }
  return build(sentences[0].trim());
}

/**
 * Lengthens a short description with whole sentences already shown on the
 * page. Descriptions that say enough, and sentences that do not fit, are left
 * alone.
 */
export function describeWith(description: string, text: string): string {
  let result = description.trim();
  if (textWidth(result) >= SHORT_DESCRIPTION) return result;
  for (const sentence of text.match(/[^.!?。！？]+(?:[.!?](?=\d)[^.!?。！？]*)*[.!?。！？]+/g) ?? []) {
    const next = `${result}${/[。！？]$/.test(result) ? "" : " "}${sentence.trim()}`;
    if (textWidth(next) <= DESCRIPTION_WIDTH) result = next;
    else if (textWidth(result) >= VERY_SHORT_DESCRIPTION) break;
  }
  return result;
}

/** The same, listing the pages a hub links to or a converter's example values. */
export function describeWithNames(description: string, names: string[], separator?: string): string {
  const base = description.trim();
  if (textWidth(base) >= SHORT_DESCRIPTION) return base;
  const fullWidth = /[。！？]$/.test(base);
  for (let count = names.length; count > 0; count--) {
    const list = names.slice(0, count).join(separator ?? (fullWidth ? "、" : ", "));
    const next = fullWidth ? `${base}${list}。` : `${base} ${list}.`;
    if (textWidth(next) <= DESCRIPTION_WIDTH) return next;
  }
  return base;
}
