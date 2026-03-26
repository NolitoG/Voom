const SERVICE_FEE_RATE = 0.15;

export type TimeSelection = {
  startHour: string;
  startMinute: string;
  endHour: string;
  endMinute: string;
};

function toMinutes(h: string, m: string): number {
  return parseInt(h, 10) * 60 + parseInt(m, 10);
}

/** Duración en horas (mínimo 1 h para el mock). */
export function computeBillableHours(selection: TimeSelection): number {
  const start = toMinutes(selection.startHour, selection.startMinute);
  let end = toMinutes(selection.endHour, selection.endMinute);
  if (end <= start) end += 24 * 60;
  const minutes = end - start;
  const hours = minutes / 60;
  return Math.max(1, Math.round(hours * 10) / 10);
}

export function computeBookingPrice(pricePerHourCop: number, billableHours: number) {
  const subtotalCop = Math.round(pricePerHourCop * billableHours);
  const serviceFeeCop = Math.round(subtotalCop * SERVICE_FEE_RATE);
  const totalCop = subtotalCop + serviceFeeCop;
  return { subtotalCop, serviceFeeCop, totalCop, serviceFeeRate: SERVICE_FEE_RATE };
}

export function formatDurationLabel(hours: number): string {
  if (hours === 1) return "1 hora";
  if (Number.isInteger(hours)) return `${hours} horas`;
  return `${hours} horas`;
}
