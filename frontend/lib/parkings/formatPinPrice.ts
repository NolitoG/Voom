/** Etiqueta corta tipo $8K para pins en el mapa */
export function formatPinPriceFromCop(cop: number): string {
  const k = cop / 1000;
  if (k >= 10) return `$${Math.round(k)}K`;
  const rounded = Math.round(k * 10) / 10;
  return Number.isInteger(rounded) ? `$${rounded}K` : `$${rounded}K`;
}
