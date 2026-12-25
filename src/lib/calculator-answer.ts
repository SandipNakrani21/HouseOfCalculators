import { answerCopy, fill, sentenceGap } from "@/config/answer-copy";
import type { CalcContext, CalculatorDef } from "@/config/calculators/types";
import type { AnswerLocale, PageAnswer } from "@/config/page-answers";
import { exampleInputs, formatResult } from "@/lib/calculator-example";

/** Whole amounts read better in a sentence without empty cents. */
const plain = (amount: string) => amount.replace(/[.,]00(?=\D*$)/, "");

/**
 * A chart of the example result and, for a country tool, the answer in words.
 * Both come from the calculator's own engine and starting inputs, so they
 * cannot disagree with the worked example lower on the page.
 */
export function calculatorAnswer(
  calculator: CalculatorDef,
  ctx: CalcContext,
  locale: AnswerLocale,
  /** The period a country tool covers; omitted for subject calculators. */
  period?: string,
): PageAnswer | undefined {
  const { t } = ctx;
  const copy = answerCopy(locale).calculator;
  const gap = sentenceGap(locale);
  // INSS and 401(k) keep their capitals; "Annual income" does not.
  const label = (text: string) => (copy.lowerLabels && !/^\p{Lu}[\p{Lu}\d(]/u.test(text) ? text.charAt(0).toLocaleLowerCase(locale) + text.slice(1) : text);
  const { values, inputs } = exampleInputs(calculator, ctx);
  const covers = fill(copy.covers, {
    tool: t(calculator.titleKey, calculator.params?.(ctx)),
    country: copy.countries[ctx.countryCode] ?? t(`country.${ctx.countryCode}`),
    period: period ?? "",
  });

  const invalid = calculator.validate?.(values, ctx);
  if (invalid) return period ? { answer: [covers, t(invalid), copy.caution].join(gap) } : undefined;

  const result = calculator.compute(values, ctx);
  const rows = [result.primary, ...result.rows.filter((row) => row.labelKey !== result.primary.labelKey)];
  const money = rows.filter((row) => row.kind === "currency" && typeof row.value === "number" && row.value > 0).slice(0, 4);
  const figure = money.length > 1
    ? {
        caption: copy.caption,
        bars: money.map((row) => ({ label: t(row.labelKey), value: Number(row.value), display: plain(formatResult(row, ctx)) })),
      }
    : undefined;
  if (!period) return figure ? { figure } : undefined;

  const shown = inputs.filter((input) => input.kind === "currency" || input.kind === "percent");
  const given = shown.filter((input) => !/^\D*0(?:[.,]0+)?\D*$/.test(input.display)).slice(0, 2)
    .map((input) => fill(copy.given, { label: label(input.label), value: plain(input.display) }))
    .join(`${gap}${answerCopy(locale).and}${gap}`);
  // Repeating an input as a "result" tells the reader nothing.
  const found = rows.filter((row) => !shown.some((input) => input.display === formatResult(row, ctx))).slice(0, 3)
    .map((row) => fill(copy.found, { label: label(t(row.labelKey)), value: plain(formatResult(row, ctx)) }))
    .join(locale === "fr-FR" ? " ; " : gap ? "; " : "、");
  const example = given ? fill(copy.example, { given, found }) : fill(copy.exampleDefaults, { found });
  return { answer: [covers, example, copy.caution].join(gap), figure };
}
