export function withWaste(quantity: number, wastePercent: number): number {
  return quantity * (1 + wastePercent / 100);
}

export type ConcreteEstimate = {
  volume: number;
  volumeWithWaste: number;
  bags: number;
  cement: number;
  sand: number;
  aggregate: number;
};

export function concrete({
  length,
  width,
  thickness,
  wastePercent = 10,
  bagYield,
  mix = [1, 2, 4],
}: {
  length: number;
  width: number;
  thickness: number;
  wastePercent?: number;
  bagYield: number;
  mix?: [number, number, number];
}): ConcreteEstimate {
  const volume = length * width * thickness;
  const volumeWithWaste = withWaste(volume, wastePercent);

  const parts = mix[0] + mix[1] + mix[2];
  const dry = volumeWithWaste * 1.54;

  return {
    volume,
    volumeWithWaste,
    bags: bagYield > 0 ? volumeWithWaste / bagYield : 0,
    cement: (dry * mix[0]) / parts,
    sand: (dry * mix[1]) / parts,
    aggregate: (dry * mix[2]) / parts,
  };
}

export type PaintEstimate = {
  paintableArea: number;
  totalArea: number;
  litres: number;
  litresPerCoat: number;
};

export function paint({
  perimeter,
  height,
  coats = 2,
  coveragePerLitre,
  openings = 0,
}: {
  perimeter: number;
  height: number;
  coats?: number;
  coveragePerLitre: number;
  openings?: number;
}): PaintEstimate {
  const totalArea = perimeter * height;
  const paintableArea = Math.max(totalArea - openings, 0);
  const litresPerCoat = coveragePerLitre > 0 ? paintableArea / coveragePerLitre : 0;

  return {
    totalArea,
    paintableArea,
    litresPerCoat,
    litres: litresPerCoat * Math.max(coats, 1),
  };
}

export type TileEstimate = {
  area: number;
  tileArea: number;
  tilesExact: number;
  tiles: number;
  boxes: number;
};

export function tiles({
  areaLength,
  areaWidth,
  tileLength,
  tileWidth,
  wastePercent = 10,
  perBox = 0,
}: {
  areaLength: number;
  areaWidth: number;
  tileLength: number;
  tileWidth: number;
  wastePercent?: number;
  perBox?: number;
}): TileEstimate {
  const area = areaLength * areaWidth;
  const tileArea = tileLength * tileWidth;

  if (tileArea <= 0) {
    return { area, tileArea: 0, tilesExact: 0, tiles: 0, boxes: 0 };
  }

  const tilesExact = area / tileArea;
  const needed = Math.ceil(withWaste(tilesExact, wastePercent));

  return {
    area,
    tileArea,
    tilesExact,
    tiles: needed,
    boxes: perBox > 0 ? Math.ceil(needed / perBox) : 0,
  };
}

export function roofArea({
  footprintLength,
  footprintWidth,
  rise,
  run = 12,
}: {
  footprintLength: number;
  footprintWidth: number;
  rise: number;
  run?: number;
}): { footprint: number; factor: number; area: number; pitchDegrees: number } {
  const footprint = footprintLength * footprintWidth;
  const slope = run === 0 ? 0 : rise / run;
  const factor = Math.sqrt(1 + slope * slope);

  return {
    footprint,
    factor,
    area: footprint * factor,
    pitchDegrees: (Math.atan(slope) * 180) / Math.PI,
  };
}

export type OhmsLaw = { volts: number; amps: number; ohms: number; watts: number };

export function ohmsLaw(
  known: "vi" | "vr" | "ir" | "pv" | "pi" | "pr",
  a: number,
  b: number,
): OhmsLaw {
  let volts = 0;
  let amps = 0;
  let ohms = 0;

  switch (known) {
    case "vi":
      volts = a;
      amps = b;
      ohms = amps === 0 ? NaN : volts / amps;
      break;
    case "vr":
      volts = a;
      ohms = b;
      amps = ohms === 0 ? NaN : volts / ohms;
      break;
    case "ir":
      amps = a;
      ohms = b;
      volts = amps * ohms;
      break;
    case "pv":
      volts = b;
      amps = volts === 0 ? 0 : a / volts;
      ohms = amps === 0 ? NaN : volts / amps;
      break;
    case "pi":
      amps = b;
      volts = amps === 0 ? NaN : a / amps;
      ohms = amps === 0 ? NaN : volts / amps;
      break;
    case "pr":
      ohms = b;
      amps = ohms <= 0 ? 0 : Math.sqrt(a / ohms);
      volts = amps * ohms;
      break;
  }

  return { volts, amps, ohms, watts: volts * amps };
}

export const GRAVITY = 9.80665;

export function force(mass: number, acceleration: number) {
  return {
    force: mass * acceleration,
    weight: mass * GRAVITY,
    energyPerMetre: mass * acceleration,
  };
}

export function torque(
  appliedForce: number,
  radius: number,
  angleDegrees = 90,
): { torque: number; effectiveForce: number } {
  const radians = (angleDegrees * Math.PI) / 180;
  const effectiveForce = appliedForce * Math.sin(radians);
  return { torque: effectiveForce * radius, effectiveForce };
}
