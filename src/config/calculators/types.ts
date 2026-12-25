import type { CalculatorCategory } from "@/config/categories";
import type { Country, CountryCode } from "@/config/countries";
import type { Formatter } from "@/lib/format";
import type { TranslateFn } from "@/lib/i18n/core";

export type { CalculatorCategory as Category } from "@/config/categories";

export type CalcContext = {
  countryCode: CountryCode;
  country: Country;
  t: TranslateFn;
  fmt: Formatter;
};

export type FieldKind =
  | "currency"
  | "percent"
  | "number"
  | "years"
  | "months"
  | "select"
  | "toggle"
  | "text";

export type SelectOption = {
  value: string;
  labelKey: string;
  label?: string;
};

export type CalculatorField = {
  id: string;
  labelKey: string;
  kind: FieldKind;
  hintKey?: string;
  min?: number;
  max?: number;
  step?: number;
  integer?: boolean;
  resolve?: (values: FieldValues) => Partial<CalculatorField>;
  slider?: boolean;
  default: number | string | boolean;
  example?: boolean;
  options?: SelectOption[];
  visibleWhen?: (values: FieldValues) => boolean;
};

export type FieldValues = Record<string, number | string | boolean>;

export type ResultKind =
  | "currency"
  | "percent"
  | "number"
  | "years"
  | "text"
  | "label";

export type ResultRow = {
  labelKey: string;
  value: number | string;
  kind: ResultKind;
  emphasis?: boolean;
  decimals?: number;
  tone?: "principal" | "returns" | "tax" | "neutral";
  hintKey?: string;
};

export type ChartSlice = {
  labelKey: string;
  value: number;
  hintKey?: string;
  tone: "principal" | "returns" | "tax" | "neutral";
};

export type BreakdownColumn = {
  key: string;
  labelKey: string;
  kind: ResultKind;
  decimals?: number;
};

export type BreakdownView = {
  id: string;
  labelKey: string;
  columns: BreakdownColumn[];
  rows: Record<string, number | string>[];
  paginate?: boolean;
};

export type CalculatorResult = {
  primary: ResultRow;
  rows: ResultRow[];
  chart?: ChartSlice[];
  table?: {
    columns: BreakdownColumn[];
    rows: Record<string, number | string>[];
  };
  breakdown?: BreakdownView[];
  notes?: { key: string; params?: Record<string, string | number> }[];
};

export type CalculatorDef = {
  slug: string;
  icon: string;
  version: number;
  category: CalculatorCategory;
  titleKey: string;
  descKey: string;
  params?: (ctx: CalcContext) => Record<string, string | number>;
  countries: CountryCode[];
  isCountrySpecific?: boolean;
  countryRelevance?: "rules" | "currency" | "units" | "none";
  relatedCalculators?: string[];
  keywordsKey?: string;
  fields: (ctx: CalcContext) => CalculatorField[];
  compute: (values: FieldValues, ctx: CalcContext) => CalculatorResult;
  validate?: (values: FieldValues, ctx: CalcContext) => string | null;
  explainerKeys?: string[];
  formula?: {
    expression: string;
    variables: { symbol: string; key: string }[];
  };
  faqKeys?: string[];
  splitEarly?: boolean;
};

export function num(values: FieldValues, id: string, fallback = 0): number {
  const raw = values[id];
  const parsed = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function str(values: FieldValues, id: string, fallback = ""): string {
  const raw = values[id];
  return raw === undefined || raw === null ? fallback : String(raw);
}

export function bool(values: FieldValues, id: string, fallback = false): boolean {
  const raw = values[id];
  return typeof raw === "boolean" ? raw : raw === "true" ? true : fallback;
}

export function countryRelevanceOf(
  calculator: Pick<CalculatorDef, "countryRelevance" | "isCountrySpecific">,
): "rules" | "currency" | "units" | "none" {
  return (
    calculator.countryRelevance ??
    (calculator.isCountrySpecific ? "rules" : "currency")
  );
}
