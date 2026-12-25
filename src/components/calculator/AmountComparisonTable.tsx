import { answerCopy, fill, sentenceGap } from "@/config/answer-copy";
import type { CalcContext, CalculatorDef } from "@/config/calculators/types";
import type { AnswerLocale } from "@/config/page-answers";
import { amountComparison } from "@/lib/amount-comparison";
import { formatResult } from "@/lib/calculator-example";

export function AmountComparisonTable({ calculator, ctx, locale }: { calculator: CalculatorDef; ctx: CalcContext; locale: AnswerLocale }) {
  const data = amountComparison(calculator, ctx);
  if (!data) return null;
  const { t, fmt } = ctx;
  const copy = answerCopy(locale).comparison;
  const country = t(`country.${ctx.countryCode}`);
  const label = t(data.fieldLabelKey, calculator.params?.(ctx));
  const first = data.rows[0], last = data.rows[data.rows.length - 1];
  const summary = [
    fill(copy.change, {
      label, country, from: fmt.currency(first.amount), to: fmt.currency(last.amount),
      result: t(data.metrics[0].labelKey), low: formatResult(first.cells[0], ctx), high: formatResult(last.cells[0], ctx),
    }),
    ...(data.share === undefined ? [] : [fill(copy.share, { share: fmt.percent(data.share, { decimals: 1 }) })]),
  ].join(sentenceGap(locale));
  const title = fill(copy.title, { country });
  return <section data-amount-comparison={calculator.slug} className="rounded-lg border border-border p-4 sm:p-6">
    <h3 className="font-semibold text-heading">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
    <p className="mt-2 text-sm leading-relaxed text-muted">{fill(copy.note, { label })}</p>
    <div className="mt-4 overflow-x-auto" role="region" aria-label={title} tabIndex={0}>
      <table className="data-table">
        <caption className="sr-only">{title}</caption>
        <thead><tr><th scope="col">{label}</th>{data.metrics.map((metric) => <th key={metric.labelKey} scope="col">{t(metric.labelKey)}</th>)}</tr></thead>
        <tbody>{data.rows.map((row) => <tr key={row.amount}>
          <th scope="row" className="tabular whitespace-nowrap">{fmt.currency(row.amount)}</th>
          {row.cells.map((cell) => <td key={cell.labelKey} className="tabular whitespace-nowrap">{formatResult(cell, ctx)}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}
