import { answerCopy, fill, sentenceGap } from "@/config/answer-copy";
import type { AnswerLocale, PageAnswer } from "@/config/page-answers";
import type { Formatter } from "@/lib/format";
import type { TranslateFn } from "@/lib/i18n/core";
import { unitName } from "@/lib/i18n/core";
import { conversionEquation, writtenUnit } from "./examples";
import { conversionFormula, convert, findUnit, type ConverterDefinition } from "./units";

/** Names that keep their capital inside a sentence; German nouns always do. */
const PROPER = /^(Celsius|Fahrenheit|Kelvin|BTU|US|UK|Imperial|[KMGT]i?B|[A-Z]{2})/;
/** English titles capitalise unit names, so callers there keep them as they are. */
export const inSentence = (name: string, locale: AnswerLocale) =>
  locale === "de-DE" || PROPER.test(name) ? name : name.charAt(0).toLocaleLowerCase(locale) + name.slice(1);
const capital = (text: string, locale: AnswerLocale) => text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);

/** Amounts people look up. Two sets, so the US and UK versions show different examples. */
type SampleSet = "a" | "b";
const DEFAULT_SAMPLES: Record<SampleSet, number[]> = { a: [1, 5, 10, 50], b: [2, 3, 15, 25] };
const SAMPLES: Record<string, Record<SampleSet, number[]>> = {
  celsius: { a: [10, 20, 30, 100], b: [5, 18, 25, 180] },
  fahrenheit: { a: [50, 68, 86, 212], b: [41, 59, 77, 350] },
  kelvin: { a: [280, 300, 350, 400], b: [275, 290, 310, 373] },
  "liters-per-100km": { a: [6, 8, 10, 12], b: [4, 5, 7, 9] },
  "km-per-liter": { a: [10, 12, 15, 20], b: [11, 14, 18, 22] },
  "mpg-us": { a: [20, 25, 30, 50], b: [22, 28, 35, 40] },
  "mpg-imperial": { a: [25, 30, 40, 50], b: [35, 45, 55, 60] },
  degree: { a: [30, 45, 90, 180], b: [15, 60, 120, 360] },
};
const SAMPLE_SET: Record<AnswerLocale, SampleSet> = { "en-US": "a", "en-GB": "b", "de-DE": "a", "fr-FR": "b", "es-ES": "a", "it-IT": "b", "nl-NL": "a", "pt-BR": "a", "ru-RU": "b", "tr-TR": "b", "ja-JP": "a", "zh-CN": "b" };

/** "L/100 km = 282.481 ÷ mpg (UK)": the working formula without its domain note. */
const readable = (formula: string) =>
  formula.replace(/ = ([\d.]+) \/ (.+?) \(\2 > 0\)$/, (_, constant: string, unit: string) => ` = ${Number(Number(constant).toFixed(3))} ÷ ${unit}`);

/** The formula as the reader's language writes numbers. */
export function displayFormula(converter: ConverterDefinition, from: string, to: string, fmt: Formatter): string {
  const language = fmt.locale.slice(0, 2);
  const named = writtenUnit(converter, from, language) !== findUnit(converter, from)!.symbol
    || writtenUnit(converter, to, language) !== findUnit(converter, to)!.symbol;
  const formula = named
    ? `${writtenUnit(converter, to, language)} = ${writtenUnit(converter, from, language)} × ${Number(convert(converter, 1, from, to).toPrecision(7))}`
    : readable(conversionFormula(converter, from, to));
  return fmt.number(1.5, { decimals: 1 }).includes(",") ? formula.replace(/(\d)\.(\d)/g, "$1,$2") : formula;
}

/** Every value a sentence template may use, calculated by the converter's own engine. */
function slots(converter: ConverterDefinition, from: string, to: string, t: TranslateFn, fmt: Formatter, locale: AnswerLocale) {
  const name = (id: string) => inSentence(unitName(t, findUnit(converter, id)!.labelKey, true), locale);
  const samples = (id: string) => (SAMPLES[id] ?? DEFAULT_SAMPLES)[SAMPLE_SET[locale]];
  const number = (value: number, decimals: number) => fmt.number(value, { decimals });
  const factorText = (value: number) => {
    const rounded = Number(value.toPrecision(7));
    return number(rounded, rounded < 1e-4 ? 10 : String(rounded).split(".")[1]?.length ?? 0);
  };
  const equation = (value: number, a: string, b: string) =>
    conversionEquation(converter, value, a, b, number, locale.slice(0, 2)).replace(/ °(?![CF])/g, "°");
  const forward = samples(from).map((sample) => equation(sample, from, to));
  /** An example in the other direction, scaled so that it never rounds to nothing. */
  const reverse = (index: number) => {
    const value = samples(to)[index];
    return convert(converter, value, to, from) >= 0.05
      ? equation(value, to, from)
      : equation(Math.round(convert(converter, samples(from)[index], from, to)), to, from);
  };
  const offset = convert(converter, 0, from, to);
  const linear = Number.isFinite(offset) && Math.abs(offset) < 1e-12;
  const factor = convert(converter, 1, from, to);
  const kind = !linear ? "formula" : factor >= 0.001 ? "multiply" : "divide";
  const values: Record<string, string> = {
    from: name(from),
    to: name(to),
    From: capital(name(from), locale),
    To: capital(name(to), locale),
    factor: factorText(kind === "divide" ? 1 / factor : factor),
    formula: displayFormula(converter, from, to, fmt),
    backFormula: displayFormula(converter, to, from, fmt),
    back1: reverse(1),
    back2: reverse(2),
  };
  forward.forEach((text, index) => {
    values[`e${index + 1}`] = text;
    values[`amount${index + 1}`] = fmt.number(samples(from)[index]);
  });
  // "30 °C" where a number cannot stand before the scale's name.
  values.quantity3 = converter.id === "temperature" ? forward[2].split(/ (?:=|≈) /)[0] : `${values.amount3}${sentenceGap(locale)}${values.from}`;
  const bars = samples(from).map((sample, index) => {
    const [label, display] = forward[index].split(/ (?:=|≈) /);
    return { label, value: convert(converter, sample, from, to), display };
  });
  return { values, kind, bars, name } as const;
}

/** The answer, chart and questions for one featured pair. */
export function pairAnswer(converter: ConverterDefinition, from: string, to: string, t: TranslateFn, fmt: Formatter, locale: AnswerLocale): PageAnswer {
  const copy = answerCopy(locale).converter;
  const { values, kind, bars } = slots(converter, from, to, t, fmt, locale);
  const note = copy.notes[converter.id];
  const all = { ...values, use: note.use, exact: note.exact };
  return {
    answer: fill(copy.pair.answer[kind], all),
    faq: [
      { question: fill(copy.pair.amount.q, all), answer: fill(copy.pair.amount.a, all) },
      { question: fill(copy.pair.reverse.q, all), answer: fill(copy.pair.reverse.a[kind], all) },
      { question: fill(copy.pair.exact.q, all), answer: note.exact },
    ],
    ...(bars.every((bar) => bar.value > 0) ? { figure: { caption: fill(copy.pair.caption, all), bars } } : {}),
  };
}

/** The same for a converter that offers every unit in its category. */
export function converterAnswer(converter: ConverterDefinition, t: TranslateFn, fmt: Formatter, locale: AnswerLocale): PageAnswer {
  const copy = answerCopy(locale);
  const [from, to] = converter.defaultPair;
  const { values, name } = slots(converter, from, to, t, fmt, locale);
  const names = converter.units.map((unit) => name(unit.id));
  const list = sentenceGap(locale)
    ? `${names.slice(0, -1).join(", ")} ${copy.and} ${names.at(-1)}`
    : new Intl.ListFormat(locale).format(names);
  const all = { ...values, use: copy.converter.notes[converter.id].use, count: String(names.length), list, List: capital(list, locale) };
  const pair = pairAnswer(converter, from, to, t, fmt, locale);
  return {
    answer: fill(copy.converter.category.answer, all),
    figure: pair.figure,
    faq: [
      { question: copy.converter.category.units.q, answer: fill(copy.converter.category.units.a, all) },
      ...pair.faq!,
    ],
  };
}
