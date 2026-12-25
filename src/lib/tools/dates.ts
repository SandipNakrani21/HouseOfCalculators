const MS_PER_DAY = 86_400_000;

export function parseDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, year, month, day] = match;
  const date = utcDate(Number(year), Number(month) - 1, Number(day));
  return isSupportedDate(date) && date.getUTCFullYear() === Number(year) && date.getUTCMonth() === Number(month) - 1 && date.getUTCDate() === Number(day) ? date : null;
}

function utcDate(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setUTCFullYear(year, month, day);
  return date;
}
export function isSupportedDate(date: Date): boolean {
  return Number.isFinite(date.getTime()) && date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999;
}
export function startOfYear(date: Date): Date {
  return utcDate(date.getUTCFullYear(), 0, 1);
}

export function toInputValue(date: Date): string {
  return isSupportedDate(date) ? date.toISOString().slice(0, 10) : "";
}

export function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

export function addMonths(date: Date, months: number): Date {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const day = date.getUTCDate();
  const lastDay = utcDate(year, month + 1, 0).getUTCDate();
  return utcDate(year, month, Math.min(day, lastDay));
}

export function calendarDifference(
  from: Date,
  to: Date,
): { years: number; months: number; days: number } {
  const [start, end] = from <= to ? [from, to] : [to, from];

  let months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth());

  if (addMonths(start, months) > end) months -= 1;

  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: daysBetween(addMonths(start, months), end),
  };
}

export function workingDaysBetween(from: Date, to: Date): number {
  const [start, end] = from <= to ? [from, to] : [to, from];
  const total = daysBetween(start, end) + 1;

  const fullWeeks = Math.floor(total / 7);
  let count = fullWeeks * 5;

  const remainder = total % 7;
  for (let i = 0; i < remainder; i += 1) {
    const day = addDays(start, fullWeeks * 7 + i).getUTCDay();
    if (day !== 0 && day !== 6) count += 1;
  }
  return count;
}

export function isoWeek(date: Date): { week: number; year: number } {
  const target = new Date(date.getTime());
  const dayOfWeek = (target.getUTCDay() + 6) % 7;
  target.setUTCDate(target.getUTCDate() - dayOfWeek + 3);

  const isoYear = target.getUTCFullYear();
  const firstThursday = utcDate(isoYear, 0, 4);
  const firstDayOfWeek = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayOfWeek + 3);

  const week =
    1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * MS_PER_DAY));
  return { week, year: isoYear };
}

export function dayOfWeek(date: Date): number {
  return date.getUTCDay();
}

export function ageOn(
  birth: Date,
  on: Date,
): { years: number; months: number; days: number; totalDays: number } {
  if (birth > on) return { years: 0, months: 0, days: 0, totalDays: 0 };
  return {
    ...calendarDifference(birth, on),
    totalDays: Math.max(daysBetween(birth, on), 0),
  };
}

export function nextBirthday(birth: Date, on: Date): Date {
  const anniversary = (year: number) => addMonths(birth, (year - birth.getUTCFullYear()) * 12);
  const candidate = anniversary(on.getUTCFullYear());
  return candidate >= on
    ? candidate
    : anniversary(on.getUTCFullYear() + 1);
}
