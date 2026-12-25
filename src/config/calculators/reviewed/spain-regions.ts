/** Regional income tax for 2026: [upper bound, marginal rate %] and the personal minimum under 65. */
export type SpainRegion = { name: string; minimum: number; scale: [number, number][] };

/** Common-regime regions, from the finance ministry's 2026 summary and each region's law. */
export const SPAIN_REGIONS: Record<string, SpainRegion> = {
  "andalucia": { name: "Andalucía", minimum: 5790, scale: [[13000, 9.5], [21100, 12], [35200, 15], [60000, 18.5], [Infinity, 22.5]] },
  "aragon": { name: "Aragón", minimum: 5550, scale: [[13072.5, 9.5], [21210, 12], [36960, 15], [52500, 18.5], [60000, 20.5], [80000, 23], [90000, 24], [130000, 25], [Infinity, 25.5]] },
  "asturias": { name: "Principado de Asturias", minimum: 6105, scale: [[12450, 9], [17707.2, 12], [33007.2, 14], [53407.2, 19.2], [70000, 21.5], [90000, 22.5], [175000, 25], [Infinity, 26]] },
  "canarias": { name: "Canarias", minimum: 5606, scale: [[13748, 9], [19422, 11.5], [35924, 14], [57566, 18.5], [93268, 23.5], [123745, 25], [Infinity, 26]] },
  "cantabria": { name: "Cantabria", minimum: 5550, scale: [[13000, 8.5], [21000, 11], [35200, 14.5], [60000, 18], [90000, 22.5], [Infinity, 24.5]] },
  "castilla-y-leon": { name: "Castilla y León", minimum: 5550, scale: [[12450, 9], [20200, 12], [35200, 14], [53407.2, 18.5], [Infinity, 21.5]] },
  "castilla-la-mancha": { name: "Castilla-La Mancha", minimum: 5550, scale: [[12450, 9.5], [20200, 12], [35200, 15], [60000, 18.5], [Infinity, 22.5]] },
  "cataluna": { name: "Cataluña", minimum: 5550, scale: [[12500, 9.5], [22000, 12.5], [33000, 16], [53000, 19], [90000, 21.5], [120000, 23.5], [175000, 24.5], [Infinity, 25.5]] },
  "extremadura": { name: "Extremadura", minimum: 5550, scale: [[12450, 7.75], [20200, 9.75], [24200, 16], [35200, 17.5], [60000, 21], [80200, 23.5], [99200, 24], [120200, 24.5], [Infinity, 25]] },
  "galicia": { name: "Galicia", minimum: 5789, scale: [[12985.35, 9], [21068.6, 11.65], [35200, 14.9], [60000, 18.4], [Infinity, 22.5]] },
  "illes-balears": { name: "Illes Balears", minimum: 5550, scale: [[10000, 9], [18000, 11.25], [30000, 14.25], [48000, 17.5], [70000, 19], [90000, 21.75], [120000, 22.75], [175000, 23.75], [Infinity, 24.75]] },
  "la-rioja": { name: "La Rioja", minimum: 5550, scale: [[12450, 8], [20200, 10.6], [35200, 13.6], [40000, 17.8], [50000, 18.3], [60000, 19], [120000, 24.5], [Infinity, 27]] },
  "madrid": { name: "Comunidad de Madrid", minimum: 5956.65, scale: [[13362.22, 8.5], [19004.63, 10.7], [35425.68, 12.8], [57320.4, 17.4], [Infinity, 20.5]] },
  "murcia": { name: "Región de Murcia", minimum: 5550, scale: [[12450, 9.5], [20200, 11.2], [34000, 13.3], [60000, 17.9], [Infinity, 22.5]] },
  "comunitat-valenciana": { name: "Comunitat Valenciana", minimum: 6105, scale: [[12000, 8.8], [22000, 11.7], [32000, 14.6], [42000, 17], [52000, 19.4], [62000, 21.9], [72000, 24.4], [100000, 26.1], [150000, 27.35], [200000, 28.35], [Infinity, 29.35]] },
};
