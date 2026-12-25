import type { CalcContext, CalculatorDef, ResultRow } from "@/config/calculators/types";
import { plural } from "@/lib/i18n/core";
import { resolveFields } from "@/lib/validation";

/** A calculator's starting inputs, as the tool itself resolves and displays them. */
export function exampleInputs(calculator: CalculatorDef, ctx: CalcContext) {
  const { t, fmt } = ctx;
  const baseFields = calculator.fields(ctx);
  const values = Object.fromEntries(baseFields.map((field) => [field.id, field.example ?? field.default]));
  const inputs = resolveFields(baseFields, values)
    .filter((field) => !field.visibleWhen || field.visibleWhen(values))
    .map((field) => {
      const value = values[field.id];
      const option = field.options?.find((item) => item.value === value);
      let display = String(value);
      if (typeof value === "boolean") display = t(value ? "common.yes" : "common.no");
      else if (option) display = option.label ?? t(option.labelKey);
      else if (typeof value === "number") {
        if (field.kind === "currency") display = fmt.currency(value);
        else if (field.kind === "percent") display = fmt.percent(value);
        else if (field.kind === "years") display = plural(t, fmt.locale, "units.yearsCount", value, { display: fmt.number(value) });
        else display = fmt.number(value, { decimals: Number.isInteger(value) ? 0 : 4 });
      }
      return { id: field.id, kind: field.kind, label: t(field.labelKey, calculator.params?.(ctx)), display };
    });
  return { values, inputs };
}

export function formatResult(row: ResultRow, { t, fmt }: CalcContext): string {
  if (row.kind === "label") return t(String(row.value));
  if (typeof row.value === "string") return row.value;
  if (row.kind === "currency") return fmt.currency(row.value, row.decimals === undefined ? undefined : { decimals: row.decimals });
  if (row.kind === "percent") return fmt.percent(row.value, { decimals: row.decimals ?? 2 });
  if (row.kind === "years") return plural(t, fmt.locale, "units.yearsCount", row.value, { display: fmt.number(row.value, { decimals: row.decimals }) });
  return fmt.number(row.value, { decimals: row.decimals ?? (Number.isInteger(row.value) ? 0 : 2) });
}
