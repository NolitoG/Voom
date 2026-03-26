/** Formato COP sin decimales (mock / UI). */
export function formatCop(amount: number): string {
  return `$${amount.toLocaleString("es-CO")}`;
}

export function formatCopCompact(amount: number): string {
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (amount >= 1000) return `$${Math.round(amount / 1000)}K`;
  return formatCop(amount);
}
