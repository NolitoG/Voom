import { formatPinPriceFromCop } from "./formatPinPrice";
import type { ExploreParking } from "./types";

function num(v: unknown): number | undefined {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return undefined;
}

function str(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}

function bool(v: unknown): boolean | undefined {
  return typeof v === "boolean" ? v : undefined;
}

/**
 * Acepta objetos del back en camelCase o snake_case.
 * Campos mínimos útiles: slug, lat/lng (o latitude/longitude), precio, nombre.
 */
export function normalizeParkingRecord(raw: Record<string, unknown>): ExploreParking | null {
  const slug = str(raw.slug) ?? str(raw.id);
  if (!slug) return null;

  const lat = num(raw.lat) ?? num(raw.latitude);
  const lng = num(raw.lng) ?? num(raw.longitude);
  if (lat == null || lng == null) return null;

  const listTitle =
    str(raw.listTitle) ?? str(raw.name) ?? str(raw.title) ?? str(raw.nombre) ?? "Parqueadero";
  const neighborhood = str(raw.neighborhood) ?? str(raw.barrio) ?? "";

  const pricePerHourCop =
    num(raw.pricePerHourCop) ?? num(raw.price_per_hour_cop) ?? num(raw.pricePerHour) ?? 0;

  const spotsAvailable =
    num(raw.spotsAvailable) ?? num(raw.spots_available) ?? num(raw.cupos) ?? 0;

  const isFull =
    bool(raw.isFull) ??
    bool(raw.is_full) ??
    bool(raw.lleno) ??
    (spotsAvailable <= 0 && bool(raw.isFull) !== false);

  const distanceFromUser =
    str(raw.distanceFromUser) ??
    str(raw.distance_label) ??
    str(raw.distanceLabel) ??
    (num(raw.distanceKm) != null ? `${raw.distanceKm}km · ${neighborhood}` : `· ${neighborhood}`);

  const mapPinPrice =
    str(raw.mapPinPrice) ??
    str(raw.map_pin_price) ??
    (pricePerHourCop > 0 ? formatPinPriceFromCop(pricePerHourCop) : "$—");

  const variantRaw = str(raw.mapPinVariant) ?? str(raw.map_pin_variant);
  const mapPinVariant: "primary" | "muted" =
    variantRaw === "muted" || isFull ? "muted" : "primary";

  return {
    slug,
    listTitle,
    neighborhood,
    distanceFromUser,
    pricePerHourCop,
    spotsAvailable: isFull ? 0 : spotsAvailable,
    isFull: Boolean(isFull),
    mapPinPrice,
    mapPinVariant,
    lat,
    lng,
  };
}

export function extractParkingArray(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === "object") {
    const o = payload as Record<string, unknown>;
    const candidates = ["data", "results", "parkings", "items", "spots"] as const;
    for (const k of candidates) {
      const v = o[k];
      if (Array.isArray(v)) return v;
    }
  }
  return [];
}
