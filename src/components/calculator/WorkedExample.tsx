import type { CalcContext, CalculatorDef } from "@/config/calculators/types";
import { exampleInputs, formatResult } from "@/lib/calculator-example";

/** The published illustration uses the same defaults and engine as the tool. */
export function WorkedExample({ calculator, ctx, omitNoteKey }: { calculator: CalculatorDef; ctx: CalcContext; omitNoteKey?: string }) {
  const { t } = ctx;
  const { values, inputs } = exampleInputs(calculator, ctx);
  const validation = calculator.validate?.(values, ctx);
  if (validation) return <section data-worked-example={calculator.slug} className="rounded-lg border border-border p-4 sm:p-6">
    <h3 className="font-semibold text-heading">{t("quality.example")}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{t(validation)}</p>
  </section>;
  const result = calculator.compute(values, ctx);
  return <section data-worked-example={calculator.slug} className="rounded-lg border border-border p-4 sm:p-6">
    <h3 className="font-semibold text-heading">{t("quality.example")}</h3>
    <p className="mt-2 text-sm leading-relaxed text-muted">{t("quality.exampleIntro", { country: t(`country.${ctx.countryCode}`), version: calculator.version })}</p>
    <div className="mt-4 grid gap-5 md:grid-cols-2">
      <ExampleTable title={t("quality.inputs")} rows={inputs.map(({ id, label, display }) => ({ id, label, display }))} />
      <ExampleTable title={t("quality.outputs")} rows={[result.primary, ...result.rows.filter(row => row.labelKey !== result.primary.labelKey)].map((row, index) => ({
        id: `${row.labelKey}-${index}`,
        label: t(row.labelKey),
        display: `${formatResult(row, ctx)}${row.hintKey ? ` (${t(row.hintKey)})` : ""}`,
      }))} />
    </div>
    {result.notes?.filter(note => note.key !== omitNoteKey).map((note, index) => <p key={index} className="mt-3 text-sm text-muted">{t(note.key, note.params)}</p>)}
    <p className="mt-4 text-sm leading-relaxed text-muted">{t("quality.assumptions")}</p>
    {/* The finance text is about interest and payment dates, which tax tools do not have. */}
    {calculator.isCountrySpecific || ["vat", "property-tax", "inflation"].includes(calculator.slug) ? null
      : <p className="mt-3 text-sm leading-relaxed text-muted">{t(`quality.limit.${calculator.category}`)}</p>}
  </section>;
}

function ExampleTable({ title, rows }: { title: string; rows: { id: string; label: string; display: string }[] }) {
  return <table className="w-full text-sm">
    <caption className="mb-2 text-start font-semibold text-heading">{title}</caption>
    <tbody className="divide-y divide-border">{rows.map(row => <tr key={row.id}>
      <th scope="row" className="py-2 pe-4 text-start font-normal text-muted [overflow-wrap:anywhere]">{row.label}</th>
      <td className="tabular max-w-[60%] py-2 text-end [overflow-wrap:anywhere]">{row.display}</td>
    </tr>)}</tbody>
  </table>;
}
