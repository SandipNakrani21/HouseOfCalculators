import { numberListError } from "@/lib/validation";
export function parseNumberList(input: string): number[] {
  if (numberListError(input)) return [];
  return input
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number)
    .filter(Number.isFinite);
}

export type Statistics = {
  count: number;
  sum: number;
  mean: number;
  median: number;
  mode: number[];
  range: number;
  min: number;
  max: number;
  populationStdDev: number;
  sampleStdDev: number;
  variance: number;
};

export function statistics(values: number[]): Statistics | null {
  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const count = values.length;
  const sum = values.reduce((total, value) => total + value, 0);
  const mean = sum / count;

  const middle = Math.floor(count / 2);
  const median =
    count % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];

  const frequency = new Map<number, number>();
  for (const value of values) frequency.set(value, (frequency.get(value) ?? 0) + 1);
  const highest = Math.max(...frequency.values());
  const mode =
    highest === 1
      ? []
      : [...frequency.entries()]
          .filter(([, times]) => times === highest)
          .map(([value]) => value)
          .sort((a, b) => a - b);

  const squaredError = values.reduce(
    (total, value) => total + (value - mean) ** 2,
    0,
  );
  const variance = squaredError / count;

  return {
    count,
    sum,
    mean,
    median,
    mode,
    range: sorted[count - 1] - sorted[0],
    min: sorted[0],
    max: sorted[count - 1],
    variance,
    populationStdDev: Math.sqrt(variance),
    sampleStdDev: count > 1 ? Math.sqrt(squaredError / (count - 1)) : NaN,
  };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x;
}

export function simplifyRatio(a: number, b: number): { a: number; b: number } {
  const decimals = Math.max(decimalPlaces(a), decimalPlaces(b));
  const factor = 10 ** decimals;
  const left = Math.round(a * factor);
  const right = Math.round(b * factor);

  const divisor = gcd(left, right) || 1;
  return { a: left / divisor, b: right / divisor };
}

function decimalPlaces(value: number): number {
  if (Number.isInteger(value)) return 0;
  const text = String(value);
  const point = text.indexOf(".");
  return point === -1 ? 0 : Math.min(text.length - point - 1, 8);
}

export function solveProportion(a: number, b: number, c: number): number {
  return a === 0 ? NaN : (b * c) / a;
}

export type QuadraticSolution =
  | { kind: "two"; x1: number; x2: number; discriminant: number }
  | { kind: "one"; x1: number; discriminant: number }
  | { kind: "complex"; real: number; imaginary: number; discriminant: number }
  | { kind: "not-quadratic" };

export function solveQuadratic(a: number, b: number, c: number): QuadraticSolution {
  if (a === 0) return { kind: "not-quadratic" };

  const discriminant = b * b - 4 * a * c;

  if (discriminant > 0) {
    const root = Math.sqrt(discriminant);
    const q = -0.5 * (b + (b >= 0 ? root : -root));
    return {
      kind: "two",
      x1: b >= 0 ? c / q : q / a,
      x2: b >= 0 ? q / a : c / q,
      discriminant,
    };
  }

  if (discriminant === 0) {
    return { kind: "one", x1: -b / (2 * a), discriminant };
  }

  return {
    kind: "complex",
    real: -b / (2 * a),
    imaginary: Math.sqrt(-discriminant) / (2 * a),
    discriminant,
  };
}

export function quadraticVertex(a: number, b: number, c: number): { x: number; y: number } {
  const x = a === 0 ? 0 : -b / (2 * a);
  return { x, y: a * x * x + b * x + c };
}

export function hypotenuse(a: number, b: number): number {
  return Math.hypot(a, b);
}

export function rightTriangleAngles(a: number, b: number): { alpha: number; beta: number } {
  const alpha = (Math.atan2(a, b) * 180) / Math.PI;
  return { alpha, beta: 90 - alpha };
}

export type Shape2D = "rectangle" | "triangle" | "circle" | "trapezoid" | "parallelogram";

export function area2D(
  shape: Shape2D,
  dimensions: { a: number; b: number; c?: number },
): { area: number; perimeter: number } {
  const { a, b, c = 0 } = dimensions;

  switch (shape) {
    case "rectangle":
      return { area: a * b, perimeter: 2 * (a + b) };
    case "triangle":
      return {
        area: (a * b) / 2,
        perimeter: NaN,
      };
    case "circle":
      return { area: Math.PI * a * a, perimeter: 2 * Math.PI * a };
    case "trapezoid":
      return { area: ((a + b) / 2) * c, perimeter: NaN };
    case "parallelogram":
      return {
        area: c >= b ? a * b : NaN,
        perimeter: c >= b ? 2 * (a + c) : NaN,
      };
  }
}

export type Shape3D = "box" | "cylinder" | "sphere" | "cone";

export function volume3D(
  shape: Shape3D,
  dimensions: { a: number; b?: number; c?: number },
): { volume: number; surface: number } {
  const { a, b = 0, c = 0 } = dimensions;

  switch (shape) {
    case "box":
      return { volume: a * b * c, surface: 2 * (a * b + b * c + a * c) };
    case "cylinder":
      return {
        volume: Math.PI * a * a * b,
        surface: 2 * Math.PI * a * (a + b),
      };
    case "sphere":
      return { volume: (4 / 3) * Math.PI * a ** 3, surface: 4 * Math.PI * a * a };
    case "cone":
      return {
        volume: (Math.PI * a * a * b) / 3,
        surface: Math.PI * a * (a + Math.hypot(a, b)),
      };
  }
}

export function power(base: number, exponent: number): number {
  return base ** exponent;
}

export function nthRoot(value: number, degree: number): number {
  if (degree === 0) return 0;
  if (value < 0) {
    return degree % 2 === 1 ? -(Math.abs(value) ** (1 / degree)) : Number.NaN;
  }
  return value ** (1 / degree);
}

export function logarithm(value: number, base: number): number {
  if (value <= 0 || base <= 0 || base === 1) return Number.NaN;
  return Math.log(value) / Math.log(base);
}
