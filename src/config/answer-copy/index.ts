import "server-only";

import type { AnswerLocale } from "@/config/page-answers";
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

type Kind = "multiply" | "divide" | "formula";

/**
 * Sentence patterns for calculated answers, written per market rather than
 * translated. `{slots}` are filled by config/converters/answers.ts and
 * lib/calculator-answer.ts.
 */
export type AnswerCopy = {
  labels: { title: string; updated: string; publisher: string; reviewer: string; sources: string; faq: string };
  and: string;
  converter: {
    pair: {
      answer: Record<Kind, string>;
      amount: { q: string; a: string };
      reverse: { q: string; a: Record<Kind, string> };
      exact: { q: string };
      caption: string;
    };
    category: { answer: string; units: { q: string; a: string } };
    /** Per converter: how exact it is, and one practical tip. */
    notes: Record<string, { exact: string; use: string }>;
  };
  calculator: {
    /** `{country}` is filled from `countries`, already in the form the sentence needs. */
    covers: string;
    example: string;
    exampleDefaults: string;
    given: string;
    found: string;
    caution: string;
    caption: string;
    /** Whether result names lose their capital inside a sentence. */
    lowerLabels: boolean;
    countries: Record<string, string>;
  };
};

const COPY: Record<AnswerLocale, AnswerCopy> = { "en-US": enUS, "en-GB": enGB, "de-DE": deDE, "fr-FR": frFR, "es-ES": esES, "it-IT": itIT, "nl-NL": nlNL, "pt-BR": ptBR, "ru-RU": ruRU, "tr-TR": trTR, "ja-JP": jaJP, "zh-CN": zhCN };

export function answerCopy(locale: AnswerLocale): AnswerCopy {
  return COPY[locale];
}

/** Japanese and Chinese put no space between sentences or list items. */
export const sentenceGap = (locale: AnswerLocale) => (/^(ja|zh)/.test(locale) ? "" : " ");

export function fill(template: string, values: Record<string, string>): string {
  return template
    .replace(/\{(\w+)\}/g, (slot, key: string) => values[key] ?? slot)
    // An abbreviation such as "Tg." already ends the sentence.
    .replace(/(?<!\.)\.\.(?!\.)/g, ".");
}
