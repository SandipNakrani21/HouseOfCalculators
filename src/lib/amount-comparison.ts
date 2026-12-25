import type { CalcContext, CalculatorDef, FieldValues, ResultRow } from "@/config/calculators/types";
import { calculatorFieldError, calculatorRules, resolveFields } from "@/lib/validation";

const FACTORS = [0.5, 0.75, 1, 1.5, 2];
const MAX_METRICS = 3;

/** The figure a visitor to this tool cares about most, so sibling tools do not show the same column first. */
const LEAD: Record<string, RegExp> = {
  "income-tax": /incomeTax|\.tax$|totalTax/i,
  salary: /month/i,
};

export type AmountComparison = {
  fieldLabelKey: string;
  metrics: ResultRow[];
  rows: { amount: number; cells: ResultRow[] }[];
  /** Income tax only: extra tax as a percentage of the extra income, from the first row to the last. */
  share?: number;
};

function round(value: number): number {
  const unit = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 1);
  return Math.round(value / unit) * unit;
}

/** Runs the published calculator at several amounts, with every other input left at the worked example. */
export function amountComparison(calculator: CalculatorDef, ctx: CalcContext): AmountComparison | undefined {
  const fields = calculator.fields(ctx);
  const base: FieldValues = Object.fromEntries(fields.map((field) => [field.id, field.example ?? field.default]));
  const amountsIn = resolveFields(fields, base).filter((field) =>
    field.kind === "currency" && Number(base[field.id]) > 0 && (!field.visibleWhen || field.visibleWhen(base)));
  const main = amountsIn.find((field) => calculator.slug === "capital-gains" && /sale|sell|proceeds/i.test(field.id)) ?? amountsIn[0];
  if (!main) return undefined;

  const example = Number(base[main.id]);
  const amounts = [...new Set(FACTORS.map((factor) => (factor === 1 ? example : round(example * factor))))];
  const runs = amounts.flatMap((amount) => {
    const values = { ...base, [main.id]: amount };
    const open = resolveFields(fields, values).filter((field) => !field.visibleWhen || field.visibleWhen(values));
    if (open.some((field) => calculatorFieldError(field, values[field.id], ctx.countryCode))) return [];
    if (amount < calculatorRules(main, ctx.countryCode).min || calculator.validate?.(values, ctx)) return [];
    const result = calculator.compute(values, ctx);
    const rows = [result.primary, ...result.rows.filter((row) => row.labelKey !== result.primary.labelKey)];
    return [{ amount, rows }];
  }).sort((a, b) => a.amount - b.amount);
  if (runs.length < 3) return undefined;

  const cell = (run: (typeof runs)[number], key: string) => run.rows.find((row) => row.labelKey === key);
  const varying = runs[0].rows.filter((row) => {
    if (row.kind !== "currency" && row.kind !== "percent") return false;
    const cells = runs.map((run) => cell(run, row.labelKey));
    if (!cells.every((item) => typeof item?.value === "number" && Number.isFinite(item.value))) return false;
    if (cells.every((item, index) => item!.value === runs[index].amount)) return false;
    return new Set(cells.map((item) => item!.value)).size > 1;
  });
  const metrics = varying.filter((row, index) => varying.findIndex((other) => other.labelKey === row.labelKey) === index);
  const lead = LEAD[calculator.slug] && metrics.find((row) => LEAD[calculator.slug].test(row.labelKey));
  const chosen = (lead ? [lead, ...metrics.filter((row) => row !== lead)] : metrics).slice(0, MAX_METRICS);
  if (!chosen.length) return undefined;

  const first = runs[0], last = runs[runs.length - 1];
  const change = Number(cell(last, chosen[0].labelKey)!.value) - Number(cell(first, chosen[0].labelKey)!.value);
  const share = (change / (last.amount - first.amount)) * 100;
  return {
    fieldLabelKey: main.labelKey,
    metrics: chosen,
    rows: runs.map((run) => ({ amount: run.amount, cells: chosen.map((row) => cell(run, row.labelKey)!) })),
    share: chosen[0].labelKey === "result.incomeTax" && calculator.slug === "income-tax" && share > 0 && share <= 100 ? share : undefined,
  };
}
