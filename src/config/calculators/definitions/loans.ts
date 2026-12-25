import type { CountryCode } from "@/config/countries";
import { MONEY_SCALE } from "@/config/calculators/scale";
import {
  num,
  type CalcContext,
  type CalculatorDef,
  type CalculatorField,
  type CalculatorResult,
} from "@/config/calculators/types";
import { amortisationMonths, amortisationSchedule, emi } from "@/lib/finance";

/**
 * Every level-payment loan on the site shares one engine. What differs between
 * a mortgage, a car loan and a student loan is the sensible range of each
 * input and the default rate, so those are the only things a definition below
 * actually specifies.
 */
function loanResult(
  principal: number,
  rate: number,
  years: number,
): CalculatorResult {
  const months = Math.round(years * 12);
  const monthly = emi(principal, rate, months);
  const totalPaid = monthly * months;
  const interest = Math.max(totalPaid - principal, 0);

  return {
    primary: {
      labelKey: "result.monthlyPayment",
      value: monthly,
      kind: "currency",
      emphasis: true,
    },
    rows: [
      {
        labelKey: "result.principal",
        value: principal,
        kind: "currency",
        tone: "principal",
      },
      {
        labelKey: "result.totalInterest",
        value: interest,
        kind: "currency",
        tone: "returns",
      },
      {
        labelKey: "result.totalPayable",
        value: totalPaid,
        kind: "currency",
        tone: "neutral",
      },
    ],
    chart: [
      { labelKey: "result.principal", value: principal, tone: "principal" },
      { labelKey: "result.totalInterest", value: interest, tone: "returns" },
    ],
    // Three views of one schedule: the month-by-month detail, the yearly
    // summary most people actually read, and the whole-term totals.
    breakdown: [
      {
        id: "monthly",
        labelKey: "breakdown.monthly",
        paginate: true,
        columns: [
          { key: "period", labelKey: "table.month", kind: "number" },
          { key: "payment", labelKey: "table.payment", kind: "currency" },
          { key: "principalPaid", labelKey: "table.principalPaid", kind: "currency" },
          { key: "interestPaid", labelKey: "table.interestPaid", kind: "currency" },
          { key: "balance", labelKey: "table.balance", kind: "currency" },
        ],
        rows: amortisationMonths(principal, rate, months).map((entry) => ({ ...entry })),
      },
      {
        id: "yearly",
        labelKey: "breakdown.yearly",
        columns: [
          { key: "year", labelKey: "table.year", kind: "number" },
          { key: "principalPaid", labelKey: "table.principalPaid", kind: "currency" },
          { key: "interestPaid", labelKey: "table.interestPaid", kind: "currency" },
          { key: "balance", labelKey: "table.balance", kind: "currency" },
        ],
        rows: amortisationSchedule(principal, rate, months).map((entry) => ({ ...entry })),
      },
      {
        id: "full-term",
        labelKey: "breakdown.fullTerm",
        columns: [
          { key: "label", labelKey: "table.item", kind: "label" },
          { key: "value", labelKey: "table.amount", kind: "currency" },
        ],
        rows: [
          { label: "result.principal", value: principal },
          { label: "result.totalInterest", value: interest },
          { label: "result.totalPayable", value: totalPaid },
          { label: "result.monthlyPayment", value: monthly },
        ],
      },
    ],
  };
}

/** Illustrative defaults, not current rates, lender offers or survey data. */
const DEFAULT_MORTGAGE_RATE: Record<string, number> = {
  in: 8.5,
  us: 6.5,
  gb: 4.5,
  ca: 4.75,
  au: 6,
  de: 3.7,
  at: 3.7,
  ch: 1.9,
  fr: 3.3,
  be: 3.3,
  nl: 3.8,
  jp: 3.85,
  es: 3.2,
  mx: 11,
  it: 3.4,
  pt: 3.3,
  br: 11,
  pl: 7.5,
  tr: 40,
  ae: 4.5,
  ru: 18.75,
  cn: 3.1,
};

function mortgageRate(country: string): number {
  return DEFAULT_MORTGAGE_RATE[country] ?? 5;
}

/** Car and personal loans are priced above this, except where mortgages move on their own. */
const CONSUMER_RATE_BASE: Record<string, number> = { jp: 1.5, ru: 22 };

function consumerRate(country: string): number {
  return CONSUMER_RATE_BASE[country] ?? mortgageRate(country);
}

const ALL = [
  "in",
  "us",
  "gb",
  "ae",
  "ca",
  "au",
  "de",
  "at",
  "ch",
  "fr",
  "be",
  "nl",
  "jp",
  "es",
  "mx",
  "it",
  "pt",
  "br",
  "pl",
  "tr",
  "ru",
  "cn",
] as const;

/** Usual terms where 25 years would be an odd starting point. */
const MORTGAGE_YEARS: Partial<Record<CountryCode, number>> = { jp: 35, nl: 30, tr: 10, us: 30 };

export const mortgageCalculator: CalculatorDef = {
  slug: "mortgage",
  icon: "🏠",
  version: 1,
  category: "finance",
  titleKey: "calc.mortgage.title",
  descKey: "calc.mortgage.desc",
  countries: [...ALL],
  fields: ({ countryCode }: CalcContext): CalculatorField[] => {
    const scale = MONEY_SCALE[countryCode];
    return [
      {
        id: "price",
        labelKey: "field.propertyPrice",
        kind: "currency",
        min: scale.loanMin,
        max: scale.loanMax,
        step: scale.loanStep,
        default: scale.defaults.property,
      },
      {
        id: "downPayment",
        labelKey: "field.downPayment",
        kind: "percent",
        min: 0,
        max: 90,
        step: 1,
        default: 20,
      },
      {
        id: "rate",
        labelKey: "field.interestRate",
        kind: "percent",
        min: 0.5,
        max: 50,
        step: 0.05,
        default: mortgageRate(countryCode),
      },
      {
        id: "years",
        labelKey: "field.loanTerm",
        kind: "years",
        min: 1,
        max: 40,
        step: 1,
        default: MORTGAGE_YEARS[countryCode] ?? 25,
      },
    ];
  },
  compute: (values) => {
    const price = num(values, "price");
    const principal = price * (1 - num(values, "downPayment") / 100);
    const result = loanResult(principal, num(values, "rate"), num(values, "years"));
    return {
      ...result,
      rows: [
        {
          labelKey: "result.loanAmount",
          value: principal,
          kind: "currency",
          tone: "neutral",
        },
        ...result.rows.slice(1),
      ],
      notes: [{ key: "calc.mortgage.note" }],
    };
  },
  explainerKeys: ["calc.mortgage.explain", "calc.mortgage.costs", "calc.loan.rateAssumption"],
  relatedCalculators: ["stamp-duty", "property-tax", "loan", "income-tax", "salary", "retirement"],
  formula: {
    expression: "A = V × (1 − d ÷ 100); P = A × i × (1 + i)ⁿ ÷ ((1 + i)ⁿ − 1)",
    variables: [
      { symbol: "V", key: "field.propertyPrice" },
      { symbol: "d", key: "field.downPayment" },
      { symbol: "P", key: "guide.loan-payment.var.payment" },
      { symbol: "A", key: "guide.loan-payment.var.amount" },
      { symbol: "i", key: "guide.loan-payment.var.rate" },
      { symbol: "n", key: "guide.loan-payment.var.periods" },
    ],
  },
};

export const autoLoanCalculator: CalculatorDef = {
  slug: "auto-loan",
  icon: "🚗",
  version: 1,
  category: "finance",
  titleKey: "calc.auto-loan.title",
  descKey: "calc.auto-loan.desc",
  countries: [...ALL],
  fields: ({ countryCode }) => {
    const scale = MONEY_SCALE[countryCode];
    return [
      {
        id: "price",
        labelKey: "field.vehiclePrice",
        kind: "currency",
        min: scale.lumpMin,
        max: Math.round(scale.lumpMax / 4),
        step: scale.lumpStep,
        default: Math.round(scale.defaults.property * 0.08),
      },
      {
        id: "downPayment",
        labelKey: "field.downPayment",
        kind: "percent",
        min: 0,
        max: 80,
        step: 1,
        default: 15,
      },
      {
        id: "rate",
        labelKey: "field.interestRate",
        kind: "percent",
        min: 0.5,
        max: 60,
        step: 0.1,
        default: consumerRate(countryCode) + 2,
      },
      {
        id: "years",
        labelKey: "field.loanTerm",
        kind: "years",
        min: 1,
        max: 8,
        step: 1,
        default: 5,
      },
    ];
  },
  compute: (values) =>
    loanResult(
      num(values, "price") * (1 - num(values, "downPayment") / 100),
      num(values, "rate"),
      num(values, "years"),
    ),
  explainerKeys: ["calc.auto-loan.explain", "calc.loan.rateAssumption"],
  relatedCalculators: ["loan", "fuel-cost", "vat", "mortgage"],
};

export const personalLoanCalculator: CalculatorDef = {
  slug: "loan",
  icon: "🏦",
  version: 2,
  category: "finance",
  titleKey: "calc.loan.title",
  descKey: "calc.loan.desc",
  countries: [...ALL],
  fields: ({ countryCode }) => {
    const scale = MONEY_SCALE[countryCode];
    return [
      {
        id: "principal",
        labelKey: "field.loanAmount",
        kind: "currency",
        // A personal loan, not a mortgage: starts near 10,000 euros' worth.
        min: scale.lumpStep,
        max: scale.loanMax,
        step: scale.lumpStep,
        // Turkish rules cap a consumer loan above 250,000 lira at 24 months
        // (BDDK decision 11620, December 2026), so its example is smaller and shorter.
        default: countryCode === "tr" ? 100_000 : scale.defaults.lump,
      },
      {
        id: "rate",
        labelKey: "field.interestRate",
        kind: "percent",
        min: 0,
        max: 60,
        step: 0.05,
        default: consumerRate(countryCode) + 3,
      },
      {
        id: "years",
        labelKey: "field.loanTerm",
        kind: "years",
        min: 1,
        max: 30,
        step: 1,
        default: countryCode === "tr" ? 3 : 5,
      },
    ];
  },
  compute: (values) =>
    loanResult(num(values, "principal"), num(values, "rate"), num(values, "years")),
  explainerKeys: ["calc.loan.explain", "calc.loan.rateAssumption"],
  // What emi() computes; a zero rate falls back to amount ÷ months.
  formula: {
    expression: "P = A × i × (1 + i)ⁿ ÷ ((1 + i)ⁿ − 1) (i > 0); P = A ÷ n (i = 0)",
    variables: [
      { symbol: "P", key: "guide.loan-payment.var.payment" },
      { symbol: "A", key: "guide.loan-payment.var.amount" },
      { symbol: "i", key: "guide.loan-payment.var.rate" },
      { symbol: "n", key: "guide.loan-payment.var.periods" },
    ],
  },
  faqKeys: [
    "calc.loan.faq.3",
    "calc.loan.faq.4",
    "calc.loan.faq.5",
    "calc.loan.faq.6",
    "calc.loan.faq.1",
    "calc.loan.faq.2",
  ],
  relatedCalculators: ["mortgage", "auto-loan", "student-loan", "income-tax", "salary", "vat"],
  splitEarly: true,
};

export const studentLoanCalculator: CalculatorDef = {
  slug: "student-loan",
  icon: "🎓",
  version: 1,
  category: "finance",
  titleKey: "calc.student-loan.title",
  descKey: "calc.student-loan.desc",
  countries: ["us", "gb", "ca", "au", "in"],
  fields: ({ countryCode }) => {
    const scale = MONEY_SCALE[countryCode];
    return [
      {
        id: "principal",
        labelKey: "field.loanBalance",
        kind: "currency",
        min: scale.lumpMin,
        max: Math.round(scale.lumpMax / 4),
        step: scale.lumpStep,
        default: Math.round(scale.defaults.income * 0.5),
      },
      {
        id: "rate",
        labelKey: "field.interestRate",
        kind: "percent",
        min: 0,
        max: 20,
        step: 0.05,
        default: countryCode === "gb" ? 7.3 : 6,
      },
      {
        id: "years",
        labelKey: "field.repaymentTerm",
        kind: "years",
        min: 1,
        max: 30,
        step: 1,
        default: 10,
      },
    ];
  },
  compute: (values, { countryCode }) => ({
    ...loanResult(
      num(values, "principal"),
      num(values, "rate"),
      num(values, "years"),
    ),
    notes:
      countryCode === "gb" || countryCode === "au"
        ? [{ key: "calc.student-loan.note.incomeContingent" }]
        : [{ key: "calc.student-loan.note.generic" }],
  }),
  explainerKeys: ["calc.student-loan.explain", "calc.loan.rateAssumption"],
  relatedCalculators: ["loan", "salary", "income-tax"],
};
