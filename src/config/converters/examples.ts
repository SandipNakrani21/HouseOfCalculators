import { convert, findUnit, type ConverterDefinition } from "./units";
/** Curated practical magnitudes, not every possible unit permutation. */
const INPUTS: Record<string, Record<string, [number, number, number]>> = {
  length: { "meter:foot": [1, 1.8, 10], "centimeter:inch": [2.54, 30, 100], "kilometer:mile": [5, 10, 42.195], "foot:meter": [3, 6, 12], "inch:centimeter": [1, 12, 24], "mile:kilometer": [1, 5, 26.2], "millimeter:inch": [10, 25.4, 50], "yard:meter": [1, 10, 100] },
  weight: { "kilogram:pound": [1, 5, 70], "pound:kilogram": [1, 10, 150], "gram:ounce": [28.349523125, 100, 250], "ounce:gram": [1, 4, 8], "stone:kilogram": [1, 10, 12], "kilogram:stone": [60, 70, 80], "tonne:pound": [1, 2.5, 10] },
  temperature: { "celsius:fahrenheit": [0, 37, 100], "fahrenheit:celsius": [32, 98.6, 212], "celsius:kelvin": [-273.15, 0, 25], "kelvin:celsius": [0, 273.15, 300] },
};

// Remaining categories use authored magnitudes selected for their ordinary applications.
const CATEGORY_INPUTS: Record<string, [number, number, number]> = {
  area: [1, 100, 1000], volume: [1, 2, 10], speed: [5, 30, 100],
  data: [1, 8, 1024], time: [1, 24, 90], energy: [1, 1000, 3600],
  pressure: [1, 100, 101.325], power: [1, 100, 1000], angle: [-90, 0, 180],
  "fuel-economy": [5, 8, 12],
};

export function conversionExamples(definition: ConverterDefinition, from: string, to: string): [number, number, number] {
  const authored = INPUTS[definition.id]?.[`${from}:${to}`];
  if (authored) return authored;
  if (definition.id === "fuel-economy" && from !== "liters-per-100km") return [20, 30, 50];
  if (definition.id === "angle" && from === "radian") return [-Math.PI / 2, 0, Math.PI];
  return CATEGORY_INPUTS[definition.id];
}

export const CONVERSION_SOURCES = [
  { name: "NIST — SI units and conversion factors", href: "https://www.nist.gov/pml/special-publication-811" },
  { name: "BIPM — International System of Units", href: "https://www.bipm.org/en/publications/si-brochure" },
];

/** Calendar units by plural category; `name` is the form without a number, where it differs. */
type UnitForms = Partial<Record<Intl.LDMLPluralRule | "name", string>> & { other: string };

/** Used where the English abbreviation means nothing to the reader. */
const TIME_NAMES: Record<string, Record<string, UnitForms>> = {
  de: { yr: { one: "Jahr", other: "Jahre" }, mo: { one: "Monat", other: "Monate" }, wk: { one: "Woche", other: "Wochen" }, d: { one: "Tag", other: "Tage" }, h: { one: "Stunde", other: "Stunden" } },
  fr: { yr: { one: "an", other: "ans" }, mo: { one: "mois", other: "mois" }, wk: { one: "semaine", other: "semaines" }, d: { one: "jour", other: "jours" }, h: { one: "heure", other: "heures" } },
  es: { yr: { one: "año", other: "años" }, mo: { one: "mes", other: "meses" }, wk: { one: "semana", other: "semanas" }, d: { one: "día", other: "días" }, h: { one: "hora", other: "horas" } },
  it: { yr: { one: "anno", other: "anni" }, mo: { one: "mese", other: "mesi" }, wk: { one: "settimana", other: "settimane" }, d: { one: "giorno", other: "giorni" }, h: { one: "ora", other: "ore" } },
  nl: { yr: { one: "jaar", other: "jaar" }, mo: { one: "maand", other: "maanden" }, wk: { one: "week", other: "weken" }, d: { one: "dag", other: "dagen" }, h: { one: "uur", other: "uur" } },
  pt: { yr: { one: "ano", other: "anos" }, mo: { one: "mês", other: "meses" }, wk: { one: "semana", other: "semanas" }, d: { one: "dia", other: "dias" }, h: { one: "hora", other: "horas" } },
  ru: { yr: { one: "год", few: "года", many: "лет", other: "года", name: "годы" }, mo: { one: "месяц", few: "месяца", many: "месяцев", other: "месяца", name: "месяцы" }, wk: { one: "неделя", few: "недели", many: "недель", other: "недели", name: "недели" }, d: { one: "день", few: "дня", many: "дней", other: "дня", name: "дни" }, h: { one: "час", few: "часа", many: "часов", other: "часа", name: "часы" } },
  tr: { yr: { other: "yıl" }, mo: { other: "ay" }, wk: { other: "hafta" }, d: { other: "gün" }, h: { other: "saat" } },
  ja: { yr: { other: "年" }, mo: { other: "か月" }, wk: { other: "週間" }, d: { other: "日" }, h: { other: "時間" } },
  zh: { yr: { other: "年" }, mo: { other: "个月" }, wk: { other: "周" }, d: { other: "天" }, h: { other: "小时" } },
};

/** The unit as written after `value`, or on its own: its symbol, or its name for calendar units. */
export function writtenUnit(converter: ConverterDefinition, id: string, language: string, value?: number): string {
  const { symbol } = findUnit(converter, id)!;
  const forms = converter.id === "time" ? TIME_NAMES[language]?.[symbol] : undefined;
  if (!forms) return symbol;
  if (value === undefined) return forms.name ?? forms.other;
  return forms[new Intl.PluralRules(language).select(value)] ?? forms.other;
}

/** "Metre (m)", without repeating a symbol the name already carries. */
export function unitLabel(label: string, symbol: string, language: string): string {
  if (label.includes(`(${symbol})`) || label === symbol) return label;
  return TIME_NAMES[language]?.[symbol] ? label : `${label} (${symbol})`;
}

/** "1 m = 3.2808 ft", with ≈ where the displayed result is rounded. */
export function conversionEquation(
  converter: ConverterDefinition,
  value: number,
  from: string,
  to: string,
  format: (value: number, decimals: number) => string,
  language = "en",
): string {
  const result = convert(converter, value, from, to);
  const rounded = Number(result.toFixed(4));
  const exact = Math.abs(result - rounded) < 1e-9;
  const decimals = String(rounded).split(".")[1]?.length ?? 0;
  return `${format(value, 0)} ${writtenUnit(converter, from, language, value)} ${exact ? "=" : "≈"} ${format(rounded, decimals)} ${writtenUnit(converter, to, language, rounded)}`;
}
