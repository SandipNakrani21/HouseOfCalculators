export function randomInt(min: number, max: number): number {
  const span = max - min + 1;
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || span <= 0 || span > 0x100000000) throw new RangeError("Unsupported random range");

  const limit = Math.floor(0x100000000 / span) * span;
  const buffer = new Uint32Array(1);
  let draw = limit;
  while (draw >= limit) {
    crypto.getRandomValues(buffer);
    draw = buffer[0];
  }
  return min + (draw % span);
}

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function splitTeams<T>(items: readonly T[], teams: number): T[][] {
  const count = Math.max(Math.floor(teams), 1);
  const result: T[][] = Array.from({ length: count }, () => []);
  if (items.length === 0) return result;

  shuffle(items).forEach((item, index) => {
    result[index % count].push(item);
  });
  return result;
}

export function parseEntries(input: string): string[] {
  return input
    .split(/[\n,]+/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function rollDice(count: number, sides: number): number[] {
  if (sides < 2 || count < 1) return [];
  return Array.from({ length: Math.min(count, 100) }, () => randomInt(1, sides));
}

export function flipCoins(count: number): {
  flips: ("heads" | "tails")[];
  heads: number;
  tails: number;
} {
  const flips = Array.from({ length: Math.max(Math.min(count, 1000), 1) }, () =>
    randomInt(0, 1) === 0 ? ("heads" as const) : ("tails" as const),
  );
  const heads = flips.filter((flip) => flip === "heads").length;
  return { flips, heads, tails: flips.length - heads };
}
