import { listParkingForExplore } from "@/data/mock/parking";
import { extractParkingArray, normalizeParkingRecord } from "./normalize";
import type { ExploreParking } from "./types";

function mockToExplore(): ExploreParking[] {
  return listParkingForExplore().map((s) => ({
    slug: s.slug,
    listTitle: s.listTitle,
    neighborhood: s.neighborhood,
    distanceFromUser: s.distanceFromUser,
    pricePerHourCop: s.pricePerHourCop,
    spotsAvailable: s.spotsAvailable,
    isFull: s.isFull,
    mapPinPrice: s.mapPinPrice,
    mapPinVariant: s.mapPinVariant,
    lat: s.lat,
    lng: s.lng,
  }));
}

function filterByQuery(items: ExploreParking[], q: string): ExploreParking[] {
  const t = q.trim().toLowerCase();
  if (!t) return items;
  return items.filter(
    (p) =>
      p.listTitle.toLowerCase().includes(t) ||
      p.neighborhood.toLowerCase().includes(t) ||
      p.distanceFromUser.toLowerCase().includes(t),
  );
}

export type FetchExploreParams = {
  q: string;
  lat?: number;
  lng?: number;
};

/**
 * GET `${NEXT_PUBLIC_PARKINGS_API_URL}?q=&lat=&lng=` esperando JSON: array o { data|results|parkings|items: [] }.
 * Sin variable de entorno → datos mock (filtrados por `q`).
 */
export async function fetchExploreParkings(params: FetchExploreParams): Promise<ExploreParking[]> {
  const base = process.env.NEXT_PUBLIC_PARKINGS_API_URL?.trim();
  if (!base) {
    return filterByQuery(mockToExplore(), params.q);
  }

  try {
    const url = new URL(base, typeof window !== "undefined" ? window.location.origin : "http://localhost");
    if (params.q) url.searchParams.set("q", params.q);
    if (params.lat != null) url.searchParams.set("lat", String(params.lat));
    if (params.lng != null) url.searchParams.set("lng", String(params.lng));

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.warn("[VOOM] Parkings API HTTP", res.status);
      return filterByQuery(mockToExplore(), params.q);
    }
    const json: unknown = await res.json();
    const rows = extractParkingArray(json);
    const out: ExploreParking[] = [];
    for (const row of rows) {
      if (row && typeof row === "object") {
        const p = normalizeParkingRecord(row as Record<string, unknown>);
        if (p) out.push(p);
      }
    }
    return out.length > 0 ? out : filterByQuery(mockToExplore(), params.q);
  } catch (e) {
    console.warn("[VOOM] Parkings API error", e);
    return filterByQuery(mockToExplore(), params.q);
  }
}
