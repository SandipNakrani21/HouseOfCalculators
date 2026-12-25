export const SECTIONS = [
  "calculators",
  "converters",
  "tools",
  "charts",
  "guides",
  "countries",
] as const;

export type Section = (typeof SECTIONS)[number];

export type CalculatorCategory =
  | "finance"
  | "math"
  | "health"
  | "business"
  | "education"
  | "engineering"
  | "construction"
  | "everyday";

export type ConverterCategory =
  | "currency"
  | "length"
  | "weight"
  | "temperature"
  | "area"
  | "volume"
  | "speed"
  | "data"
  | "energy"
  | "pressure"
  | "power"
  | "time"
  | "angle"
  | "fuel-economy";

export type ToolCategory = "date-time" | "number-math" | "utility" | "planning";

export type ChartCategory = "conversion" | "math" | "finance" | "everyday";

export type GuideCategory =
  | "how-to-calculate"
  | "what-is"
  | "formulas"
  | "practical";

export const CALCULATOR_CATEGORIES: CalculatorCategory[] = [
  "finance",
  "math",
  "health",
  "business",
  "education",
  "engineering",
  "construction",
  "everyday",
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  "date-time",
  "number-math",
  "utility",
  "planning",
];

export const CHART_CATEGORIES: ChartCategory[] = [
  "conversion",
  "math",
  "finance",
  "everyday",
];

export const GUIDE_CATEGORIES: GuideCategory[] = [
  "how-to-calculate",
  "what-is",
  "formulas",
  "practical",
];

export function categoryKey(section: Section, category: string): string {
  return `category.${section}.${category}`;
}

export function sectionKey(section: Section): string {
  return `section.${section}`;
}
