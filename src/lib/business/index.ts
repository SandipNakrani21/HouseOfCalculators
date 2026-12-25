export function profitMargin(revenue: number, cost: number): number {
  return revenue === 0 ? NaN : ((revenue - cost) / revenue) * 100;
}

export function markup(revenue: number, cost: number): number {
  return cost === 0 ? NaN : ((revenue - cost) / cost) * 100;
}

export function markupToMargin(markupPercent: number): number {
  const ratio = markupPercent / 100;
  return ratio === -1 ? NaN : (ratio / (1 + ratio)) * 100;
}

export function marginToMarkup(marginPercent: number): number {
  const ratio = marginPercent / 100;
  return ratio === 1 ? NaN : (ratio / (1 - ratio)) * 100;
}

export function priceForMargin(cost: number, marginPercent: number): number {
  const ratio = marginPercent / 100;
  return ratio >= 1 ? NaN : cost / (1 - ratio);
}

export function priceForMarkup(cost: number, markupPercent: number): number {
  return cost * (1 + markupPercent / 100);
}

export type BreakEven = {
  units: number;
  revenue: number;
  contributionPerUnit: number;
  contributionMargin: number;
  neverBreaksEven: boolean;
};

export function breakEven({
  fixedCosts,
  pricePerUnit,
  variableCostPerUnit,
}: {
  fixedCosts: number;
  pricePerUnit: number;
  variableCostPerUnit: number;
}): BreakEven {
  const contributionPerUnit = pricePerUnit - variableCostPerUnit;
  const contributionMargin =
    pricePerUnit === 0 ? 0 : (contributionPerUnit / pricePerUnit) * 100;

  if (contributionPerUnit <= 0) {
    return {
      units: 0,
      revenue: 0,
      contributionPerUnit,
      contributionMargin,
      neverBreaksEven: true,
    };
  }

  const units = fixedCosts / contributionPerUnit;
  return {
    units,
    revenue: units * pricePerUnit,
    contributionPerUnit,
    contributionMargin,
    neverBreaksEven: false,
  };
}

export function roi(gain: number, cost: number): number {
  return cost === 0 ? NaN : ((gain - cost) / cost) * 100;
}

export function roas(revenue: number, adSpend: number): number {
  return adSpend === 0 ? NaN : revenue / adSpend;
}

export function growthRate(from: number, to: number): number {
  return from === 0 ? NaN : ((to - from) / from) * 100;
}

export function applyDiscount(
  price: number,
  percent: number,
): { final: number; saved: number } {
  const saved = (price * percent) / 100;
  return { final: price - saved, saved };
}

export function discountPercent(original: number, sale: number): number {
  return original === 0 ? 0 : ((original - sale) / original) * 100;
}

export function fuelCost({
  distance,
  economy,
  pricePerUnit,
  consumptionStyle = false,
}: {
  distance: number;
  economy: number;
  pricePerUnit: number;
  consumptionStyle?: boolean;
}): { fuel: number; cost: number; costPerDistance: number } {
  if (economy <= 0) return { fuel: 0, cost: 0, costPerDistance: 0 };

  const fuel = consumptionStyle ? (distance * economy) / 100 : distance / economy;
  const cost = fuel * pricePerUnit;
  return { fuel, cost, costPerDistance: distance === 0 ? 0 : cost / distance };
}

export function electricityCost({
  watts,
  hoursPerDay,
  pricePerKwh,
  days = 30,
}: {
  watts: number;
  hoursPerDay: number;
  pricePerKwh: number;
  days?: number;
}): { kwhPerDay: number; kwhTotal: number; costPerDay: number; costTotal: number } {
  const kwhPerDay = (watts * hoursPerDay) / 1000;
  const kwhTotal = kwhPerDay * days;
  return {
    kwhPerDay,
    kwhTotal,
    costPerDay: kwhPerDay * pricePerKwh,
    costTotal: kwhTotal * pricePerKwh,
  };
}

export function recipeScale(
  originalServings: number,
  desiredServings: number,
): number {
  return originalServings <= 0 ? 0 : desiredServings / originalServings;
}

export type GradePoint = { credits: number; points: number };

export function gpa(entries: GradePoint[]): number {
  const credits = entries.reduce((total, entry) => total + entry.credits, 0);
  if (credits === 0) return 0;
  const weighted = entries.reduce(
    (total, entry) => total + entry.credits * entry.points,
    0,
  );
  return weighted / credits;
}

export function weightedGrade(
  entries: { weight: number; score: number }[],
): { score: number; weightUsed: number } {
  const weightUsed = entries.reduce((total, entry) => total + entry.weight, 0);
  if (weightUsed === 0) return { score: 0, weightUsed: 0 };
  const weighted = entries.reduce(
    (total, entry) => total + entry.weight * entry.score,
    0,
  );
  return { score: weighted / weightUsed, weightUsed };
}

export function scoreNeeded({
  currentScore,
  completedWeight,
  targetScore,
}: {
  currentScore: number;
  completedWeight: number;
  targetScore: number;
}): { needed: number; remainingWeight: number; possible: boolean } {
  const remainingWeight = 100 - completedWeight;
  if (remainingWeight <= 0) {
    return { needed: 0, remainingWeight: 0, possible: currentScore >= targetScore };
  }

  const earned = (currentScore * completedWeight) / 100;
  const needed = ((targetScore - earned) / remainingWeight) * 100;
  return { needed, remainingWeight, possible: needed <= 100 };
}
