import { COUNTRY_CODES, type CountryCode } from "@/config/countries";

export type MoneyScale = {
  monthlyStep: number;
  monthlyMin: number;
  monthlyMax: number;
  lumpStep: number;
  lumpMin: number;
  lumpMax: number;
  incomeStep: number;
  incomeMin: number;
  incomeMax: number;
  loanStep: number;
  loanMin: number;
  loanMax: number;
  defaults: {
    monthly: number;
    lump: number;
    income: number;
    loan: number;
    property: number;
  };
};

const UNITS_PER_EUR: Record<CountryCode, number> = {
  us: 1,
  gb: 0.85,
  ca: 1.5,
  au: 1.65,
  de: 1,
  at: 1,
  ch: 0.95,
  fr: 1,
  be: 1,
  nl: 1,
  jp: 165,
  es: 1,
  mx: 20,
  it: 1,
  pt: 1,
  br: 6,
  pl: 4.3,
  tr: 40,
  ae: 4,
  in: 90,
  ru: 100,
  cn: 7.8,
};

const TYPICAL: Record<CountryCode, { income: number; property: number }> = {
  us: { income: 85_000, property: 420_000 },
  gb: { income: 45_000, property: 300_000 },
  ca: { income: 70_000, property: 650_000 },
  au: { income: 95_000, property: 800_000 },
  de: { income: 50_000, property: 400_000 },
  at: { income: 48_000, property: 380_000 },
  ch: { income: 90_000, property: 900_000 },
  fr: { income: 40_000, property: 300_000 },
  be: { income: 45_000, property: 320_000 },
  nl: { income: 45_000, property: 450_000 },
  jp: { income: 4_500_000, property: 45_000_000 },
  es: { income: 30_000, property: 220_000 },
  mx: { income: 300_000, property: 2_500_000 },
  it: { income: 30_000, property: 220_000 },
  pt: { income: 22_000, property: 250_000 },
  br: { income: 60_000, property: 500_000 },
  pl: { income: 90_000, property: 600_000 },
  tr: { income: 600_000, property: 4_000_000 },
  ae: { income: 300_000, property: 1_800_000 },
  in: { income: 1_200_000, property: 6_000_000 },
  ru: { income: 1_200_000, property: 9_000_000 },
  cn: { income: 150_000, property: 2_000_000 },
};

export const UNIT_PRICE: Record<CountryCode, { fuel: number; electricity: number }> = {
  us: { fuel: 3.5, electricity: 0.17 },
  gb: { fuel: 6.6, electricity: 0.27 },
  ca: { fuel: 1.5, electricity: 0.16 },
  au: { fuel: 1.9, electricity: 0.33 },
  de: { fuel: 1.8, electricity: 0.38 },
  at: { fuel: 1.6, electricity: 0.3 },
  ch: { fuel: 1.8, electricity: 0.28 },
  fr: { fuel: 1.75, electricity: 0.2 },
  be: { fuel: 1.7, electricity: 0.35 },
  nl: { fuel: 2.1, electricity: 0.27 },
  jp: { fuel: 170, electricity: 31 },
  es: { fuel: 1.5, electricity: 0.15 },
  mx: { fuel: 24, electricity: 1.5 },
  it: { fuel: 1.8, electricity: 0.3 },
  pt: { fuel: 1.75, electricity: 0.24 },
  br: { fuel: 6, electricity: 0.9 },
  pl: { fuel: 6, electricity: 1.1 },
  tr: { fuel: 60, electricity: 3 },
  ae: { fuel: 2.7, electricity: 0.3 },
  in: { fuel: 100, electricity: 7 },
  ru: { fuel: 65, electricity: 7 },
  cn: { fuel: 8, electricity: 0.5 },
};

function nice(value: number): number {
  if (value <= 0) return 1;
  const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
  const normalised = value / magnitude;
  const stepped = normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10;
  return stepped * magnitude;
}

function niceFloor(value: number): number {
  if (value <= 0) return 1;
  const magnitude = Math.pow(10, Math.floor(Math.log10(value)));
  const normalised = value / magnitude;
  const stepped = normalised >= 10 ? 10 : normalised >= 5 ? 5 : normalised >= 2 ? 2 : 1;
  return stepped * magnitude;
}

function buildScale(country: CountryCode): MoneyScale {
  const factor = UNITS_PER_EUR[country];
  const typical = TYPICAL[country];
  const at = (euros: number) => nice(euros * factor);
  const floorAt = (euros: number) => niceFloor(euros * factor);

  const defaults = {
    monthly: at(400),
    lump: at(10_000),
    income: typical.income,
    loan: Math.round(typical.property * 0.8),
    property: typical.property,
  };

  const range = (min: number, max: number, value: number) => ({
    min: Math.min(min, value),
    max: Math.max(max, value),
  });

  const incomeFloor = country === "ru" ? 300_000 : floorAt(10_000);
  const income = range(incomeFloor, at(1_000_000), defaults.income);
  const loan = range(floorAt(5_000), at(2_000_000), defaults.loan);
  const monthly = range(floorAt(25), at(20_000), defaults.monthly);
  const lump = range(floorAt(500), at(2_000_000), defaults.lump);

  return {
    monthlyStep: at(25),
    monthlyMin: monthly.min,
    monthlyMax: monthly.max,
    lumpStep: at(500),
    lumpMin: lump.min,
    lumpMax: lump.max,
    incomeStep: at(1_000),
    incomeMin: income.min,
    incomeMax: income.max,
    loanStep: at(5_000),
    loanMin: loan.min,
    loanMax: loan.max,
    defaults,
  };
}

export const MONEY_SCALE: Record<CountryCode, MoneyScale> = Object.fromEntries(
  COUNTRY_CODES.map((code) => [code, buildScale(code)]),
) as Record<CountryCode, MoneyScale>;
