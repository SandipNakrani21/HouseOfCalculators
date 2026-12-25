import type { ConverterCategory } from "@/config/categories";

export type UnitDefinition = {
  id: string;
  labelKey: string;
  symbol: string;
  urlName?: string;
  factor?: number;
  toBase?: (value: number) => number;
  fromBase?: (value: number) => number;
  decimals?: number;
};

export type ConverterDefinition = {
  id: string;
  category: ConverterCategory;
  slug: string;
  titleKey: string;
  descKey: string;
  icon: string;
  baseUnit: string;
  units: UnitDefinition[];
  featuredPairs: [string, string][];
  defaultPair: [string, string];
  explainerKey: string;
};

export function convert(
  definition: ConverterDefinition,
  value: number,
  fromId: string,
  toId: string,
): number {
  const from = definition.units.find((unit) => unit.id === fromId);
  const to = definition.units.find((unit) => unit.id === toId);
  if (!from || !to || !Number.isFinite(value)) return NaN;
  if (fromId === toId) return value;

  const base = from.toBase ? from.toBase(value) : value * (from.factor ?? 1);
  return to.fromBase ? to.fromBase(base) : base / (to.factor ?? 1);
}

export function unitRatio(
  definition: ConverterDefinition,
  fromId: string,
  toId: string,
): number {
  return convert(definition, 1, fromId, toId);
}

export function findUnit(
  definition: ConverterDefinition,
  id: string,
): UnitDefinition | undefined {
  return definition.units.find((unit) => unit.id === id);
}

export function conversionFormula(definition: ConverterDefinition, from: string, to: string): string {
  const fromUnit = findUnit(definition, from)!;
  const toUnit = findUnit(definition, to)!;
  const number = (n: number) => Number(n.toPrecision(12)).toString();
  if (definition.category === "fuel-economy" && (from === "liters-per-100km" || to === "liters-per-100km") && from !== to) {
    return `${toUnit.symbol} = ${number(convert(definition, 1, from, to))} / ${fromUnit.symbol} (${fromUnit.symbol} > 0)`;
  }
  if (from === "fahrenheit" && to === "celsius") return `${toUnit.symbol} = (${fromUnit.symbol} − 32) ÷ 1.8`;
  const offset = convert(definition, 0, from, to);
  const scale = convert(definition, 1, from, to) - offset;
  return `${toUnit.symbol} = ${fromUnit.symbol} × ${number(scale)}${offset ? ` ${offset >= 0 ? "+" : "−"} ${number(Math.abs(offset))}` : ""}`;
}
const TABLE_STEPS = [1, 2, 5, 10, 20, 50, 100, 250, 500, 1000];

const FUEL_STEPS: Record<string, number[]> = {
  "liters-per-100km": [3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20],
  "km-per-liter": [5, 8, 10, 12, 14, 15, 16, 18, 20, 25, 30],
};
const MPG_STEPS = [15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80];

export function tableSteps(converter: ConverterDefinition, from: string): number[] {
  return converter.id === "fuel-economy" ? FUEL_STEPS[from] ?? MPG_STEPS : TABLE_STEPS;
}
