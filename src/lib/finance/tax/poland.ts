/** Ordinary 2026 full-year employment, twelve near-equal monthly wage payments. */
export function polishEmployeeContributions(annual: number) {
  const totalCents = Math.round(Math.max(annual, 0) * 100);
  const monthlyCents = Math.floor(totalCents / 12);
  let remainingPensionBase = 28_260_000;
  let pension = 0, disability = 0, sickness = 0, health = 0;
  // §5(2) of the contribution settlement regulation rounds half a grosz up.
  // Integer grosz and basis points avoid cases such as 4809 * 1.5% rounding
  // 72.135 PLN down to 72.13 through binary floating-point representation.
  const roundedContribution = (base: number, basisPoints: number) =>
    Math.floor((base * basisPoints + 5_000) / 10_000);
  for (let month = 0; month < 12; month++) {
    // Allocate at most one extra grosz to the first remainder months.
    const wage = monthlyCents + (month < totalCents % 12 ? 1 : 0);
    const capped = Math.min(wage, remainingPensionBase);
    remainingPensionBase = Math.max(remainingPensionBase - capped, 0);
    const p = roundedContribution(capped, 976);
    const d = roundedContribution(capped, 150);
    const s = roundedContribution(wage, 245);
    pension += p;
    disability += d;
    sickness += s;
    health += roundedContribution(wage - p - d - s, 900);
  }
  const social = (pension + disability + sickness) / 100;
  return { social, health: health / 100, pension: pension / 100, disability: disability / 100, sickness: sickness / 100 };
}

/** Local marginal percentage before monthly/annual monetary rounding steps. */
export function polishEmploymentMarginalRate(gross: number) {
  const socialRate = gross < 282_600 ? 0.1371 : 0.0245;
  const taxable = gross - polishEmployeeContributions(gross).social - 3_000;
  const pitRate = taxable >= 120_000 ? 0.32 : taxable > 30_000 ? 0.12 : 0;
  return 100 * (socialRate + (0.09 + pitRate) * (1 - socialRate));
}
