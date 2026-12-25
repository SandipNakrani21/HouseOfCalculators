import { applySlabs, marginalRate, type Slab, type SlabPortion } from "./slabs";

export type IncomeTaxInput = {
  grossIncome: number;
  regime?: string;
  deductions?: number;
};

export type Levy = { labelKey: string; amount: number };

export type IncomeTaxResult = {
  grossIncome: number;
  standardDeduction: number;
  otherDeductions: number;
  taxableIncome: number;
  baseTax: number;
  credit: number;
  surtaxes: Levy[];
  social: Levy[];
  incomeTax: number;
  totalTax: number;
  netIncome: number;
  effectiveRate: number;
  marginalRate: number;
  portions: SlabPortion[];
  taxYear: string;
  noteKey: string;
};

export type RegimeOption = { value: string; labelKey: string };

export type IncomeTaxRules = {
  taxYear: string;
  verifiedFor: string;
  regimes: RegimeOption[];
  defaultRegime: string;
  allowsDeductions: (regime: string) => boolean;
  compute: (input: IncomeTaxInput) => IncomeTaxResult;
};

type Ctx = {
  gross: number;
  taxable: number;
  tax: number;
  regime: string;
};

export type RuleSpec = {
  taxYear: string;
  verifiedFor: string;
  noteKey: string;
  regimes?: RegimeOption[];
  defaultRegime?: string;
  deductions?: boolean | ((regime: string) => boolean);
  deductionMode?: "additional" | "replace-allowance";
  allowance?: number | ((gross: number, regime: string) => number);
  roundTaxable?: (taxable: number) => number;
  slabs?: Slab[] | ((regime: string) => Slab[]);
  formula?: (taxable: number, regime: string) => number;
  roundTax?: (tax: number) => number;
  credit?: (ctx: Ctx) => number;
  surtax?: (ctx: Ctx) => Levy[];
  social?: (ctx: { gross: number; regime: string }) => Levy[];
};

const EMPTY_SLABS: Slab[] = [{ from: 0, rate: 0 }];

export function defineRules(spec: RuleSpec): IncomeTaxRules {
  const regimes = spec.regimes ?? [];
  const defaultRegime = spec.defaultRegime ?? regimes[0]?.value ?? "default";

  const allowsDeductions: (regime: string) => boolean =
    typeof spec.deductions === "function"
      ? spec.deductions
      : () => spec.deductions !== false;

  return {
    taxYear: spec.taxYear,
    verifiedFor: spec.verifiedFor,
    regimes,
    defaultRegime,
    allowsDeductions,
    compute: ({ grossIncome, regime = defaultRegime, deductions = 0 }) => {
      const gross = Math.max(grossIncome, 0);

      const availableAllowance = Math.min(
        typeof spec.allowance === "function"
          ? spec.allowance(gross, regime)
          : (spec.allowance ?? 0),
        gross,
      );

      const requested = allowsDeductions(regime) ? Math.max(deductions, 0) : 0;
      const replaces = spec.deductionMode === "replace-allowance";
      const useItemised = replaces && requested > availableAllowance;
      const allowance = useItemised ? 0 : availableAllowance;
      const room = Math.max(gross - allowance, 0);
      const claimed = replaces && !useItemised ? 0 : Math.min(requested, room);
      const unroundedTaxable = Math.max(room - claimed, 0);
      const taxable = spec.roundTaxable?.(unroundedTaxable) ?? unroundedTaxable;

      const slabs =
        typeof spec.slabs === "function"
          ? spec.slabs(regime)
          : (spec.slabs ?? EMPTY_SLABS);

      const banded = applySlabs(taxable, slabs);
      const unroundedBaseTax = spec.formula ? spec.formula(taxable, regime) : banded.tax;
      const baseTax = spec.roundTax?.(unroundedBaseTax) ?? unroundedBaseTax;

      const ctx: Ctx = { gross, taxable, tax: baseTax, regime };
      const credit = Math.min(spec.credit?.(ctx) ?? 0, baseTax);
      const afterCredit = Math.max(baseTax - credit, 0);

      const surtaxes = (spec.surtax?.({ ...ctx, tax: afterCredit }) ?? []).filter(
        (levy) => levy.amount > 0,
      );
      const social = (spec.social?.({ gross, regime }) ?? []).filter(
        (levy) => levy.amount > 0,
      );

      const incomeTax =
        afterCredit + surtaxes.reduce((sum, levy) => sum + levy.amount, 0);
      const totalTax =
        incomeTax + social.reduce((sum, levy) => sum + levy.amount, 0);

      return {
        grossIncome: gross,
        standardDeduction: allowance,
        otherDeductions: claimed,
        taxableIncome: taxable,
        baseTax,
        credit,
        surtaxes,
        social,
        incomeTax,
        totalTax,
        netIncome: gross - totalTax,
        effectiveRate: gross > 0 ? (totalTax / gross) * 100 : 0,
        marginalRate: spec.formula
          ? formulaMarginalRate(spec.formula, taxable, regime)
          : marginalRate(taxable, slabs),
        portions: spec.formula ? [] : banded.portions,
        taxYear: spec.taxYear,
        noteKey: spec.noteKey,
      };
    },
  };
}

function formulaMarginalRate(
  formula: (taxable: number, regime: string) => number,
  taxable: number,
  regime: string,
): number {
  const step = 100;
  return ((formula(taxable + step, regime) - formula(taxable, regime)) / step) * 100;
}

export function contribution(
  gross: number,
  rate: number,
  { floor = 0, ceiling = Infinity }: { floor?: number; ceiling?: number } = {},
): number {
  const base = Math.max(Math.min(gross, ceiling) - floor, 0);
  return (base * rate) / 100;
}
