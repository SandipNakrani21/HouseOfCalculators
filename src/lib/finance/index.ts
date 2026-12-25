const pct = (rate: number) => rate / 100;

export function sipFutureValue(
  monthly: number,
  annualRate: number,
  years: number,
): number {
  const n = Math.round(years * 12);
  if (n <= 0) return 0;
  const i = pct(annualRate) / 12;
  if (i === 0) return monthly * n;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

export function stepUpSipFutureValue(
  monthly: number,
  annualRate: number,
  years: number,
  stepUpRate: number,
): number {
  const i = pct(annualRate) / 12;
  const totalMonths = Math.round(years * 12);
  let balance = 0;
  let instalment = monthly;

  for (let month = 1; month <= totalMonths; month += 1) {
    balance = (balance + instalment) * (1 + i);
    if (month % 12 === 0) instalment *= 1 + pct(stepUpRate);
  }
  return balance;
}

export function stepUpSipInvested(
  monthly: number,
  years: number,
  stepUpRate: number,
): number {
  const totalMonths = Math.round(years * 12);
  let invested = 0;
  let instalment = monthly;

  for (let month = 1; month <= totalMonths; month += 1) {
    invested += instalment;
    if (month % 12 === 0) instalment *= 1 + pct(stepUpRate);
  }
  return invested;
}

export function compoundFutureValue(
  principal: number,
  annualRate: number,
  years: number,
  compoundsPerYear: number,
): number {
  if (compoundsPerYear <= 0) return principal;
  const i = pct(annualRate) / compoundsPerYear;
  return principal * Math.pow(1 + i, compoundsPerYear * years);
}

export function emi(
  principal: number,
  annualRate: number,
  months: number,
): number {
  if (months <= 0) return 0;
  const i = pct(annualRate) / 12;
  if (i === 0) return principal / months;
  const growth = Math.pow(1 + i, months);
  return (principal * i * growth) / (growth - 1);
}

export type AmortisationYear = {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  balance: number;
};

export function amortisationSchedule(
  principal: number,
  annualRate: number,
  months: number,
): AmortisationYear[] {
  const payment = emi(principal, annualRate, months);
  const i = pct(annualRate) / 12;
  const schedule: AmortisationYear[] = [];

  let balance = principal;
  let year = 0;
  let principalPaid = 0;
  let interestPaid = 0;

  for (let month = 1; month <= months; month += 1) {
    const interest = balance * i;
    const towardsPrincipal = Math.min(payment - interest, balance);
    balance = Math.max(balance - towardsPrincipal, 0);
    principalPaid += towardsPrincipal;
    interestPaid += interest;

    if (month % 12 === 0 || month === months) {
      year += 1;
      schedule.push({
        year,
        principalPaid,
        interestPaid,
        totalPaid: principalPaid + interestPaid,
        balance,
      });
      principalPaid = 0;
      interestPaid = 0;
    }
  }
  return schedule;
}

export function inflationAdjusted(
  amount: number,
  inflationRate: number,
  years: number,
): { futureCost: number; presentValue: number } {
  const factor = Math.pow(1 + pct(inflationRate), years);
  return { futureCost: amount * factor, presentValue: amount / factor };
}

export type AmortisationMonth = {
  period: number;
  payment: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
};

export function amortisationMonths(
  principal: number,
  annualRate: number,
  months: number,
): AmortisationMonth[] {
  const payment = emi(principal, annualRate, months);
  const i = pct(annualRate) / 12;
  const schedule: AmortisationMonth[] = [];

  let balance = principal;
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * i;
    const towardsPrincipal = Math.min(payment - interest, balance);
    balance = Math.max(balance - towardsPrincipal, 0);
    schedule.push({
      period: month,
      payment,
      principalPaid: towardsPrincipal,
      interestPaid: interest,
      balance,
    });
  }
  return schedule;
}
