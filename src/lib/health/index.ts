export const KG_PER_POUND = 0.45359237;
export const CM_PER_INCH = 2.54;

export function poundsToKilograms(pounds: number): number {
  return pounds * KG_PER_POUND;
}

export function kilogramsToPounds(kilograms: number): number {
  return kilograms / KG_PER_POUND;
}

export function inchesToCentimetres(inches: number): number {
  return inches * CM_PER_INCH;
}

export function feetInchesToCentimetres(feet: number, inches: number): number {
  return inchesToCentimetres(feet * 12 + inches);
}

export function bmi(kilograms: number, centimetres: number): number {
  if (centimetres <= 0) return 0;
  const metres = centimetres / 100;
  return kilograms / (metres * metres);
}

export type BmiBand = "underweight" | "healthy" | "overweight" | "obese";

export function bmiBand(value: number): BmiBand {
  if (value < 18.5) return "underweight";
  if (value < 25) return "healthy";
  if (value < 30) return "overweight";
  return "obese";
}

export function healthyWeightRange(centimetres: number): { min: number; max: number } {
  const metres = centimetres / 100;
  const area = metres * metres;
  return { min: 18.5 * area, max: 24.9 * area };
}

export type Sex = "male" | "female";

export function bmr(kilograms: number, centimetres: number, age: number, sex: Sex): number {
  const base = 10 * kilograms + 6.25 * centimetres - 5 * age;
  return sex === "male" ? base + 5 : base - 161;
}

export const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
} as const;

export type ActivityLevel = keyof typeof ACTIVITY_FACTORS;

export function tdee(basal: number, level: ActivityLevel): number {
  return basal * ACTIVITY_FACTORS[level];
}

export function navyBodyFat({
  sex,
  centimetres,
  waist,
  neck,
  hip = 0,
}: {
  sex: Sex;
  centimetres: number;
  waist: number;
  neck: number;
  hip?: number;
}): number {
  if (centimetres <= 0 || (sex === "male" ? waist - neck : waist + hip - neck) <= 0) return NaN;

  const value =
    sex === "male"
      ? 495 /
          (1.0324 -
            0.19077 * Math.log10(waist - neck) +
            0.15456 * Math.log10(centimetres)) -
        450
      : 495 /
          (1.29579 -
            0.35004 * Math.log10(waist + hip - neck) +
            0.221 * Math.log10(centimetres)) -
        450;

  return Number.isFinite(value) && value >= 0 && value <= 100 ? value : NaN;
}

export function bodyComposition(kilograms: number, fatPercent: number) {
  const fat = (kilograms * fatPercent) / 100;
  return { fat, lean: kilograms - fat };
}

export function waterIntake(kilograms: number, exerciseMinutes: number): number {
  const base = kilograms * 35;
  return base + (exerciseMinutes / 30) * 350;
}

export function macros(
  calories: number,
  split: { protein: number; carbs: number; fat: number },
): { protein: number; carbs: number; fat: number } {
  return {
    protein: (calories * split.protein) / 100 / 4,
    carbs: (calories * split.carbs) / 100 / 4,
    fat: (calories * split.fat) / 100 / 9,
  };
}

export function pacePerKm(kilometres: number, totalSeconds: number): number {
  return kilometres <= 0 ? 0 : totalSeconds / kilometres;
}

export function speedKmh(kilometres: number, totalSeconds: number): number {
  return totalSeconds <= 0 ? 0 : (kilometres / totalSeconds) * 3600;
}

export function splitDuration(totalSeconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const whole = Math.max(Math.round(totalSeconds), 0);
  return {
    hours: Math.floor(whole / 3600),
    minutes: Math.floor((whole % 3600) / 60),
    seconds: whole % 60,
  };
}

export function formatDuration(totalSeconds: number): string {
  const { hours, minutes, seconds } = splitDuration(totalSeconds);
  const pad = (value: number) => String(value).padStart(2, "0");
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${minutes}:${pad(seconds)}`;
}
