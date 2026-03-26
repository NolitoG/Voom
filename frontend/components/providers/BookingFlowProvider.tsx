"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getParkingBySlug } from "@/data/mock/parking";
import type { ParkingSlug, ParkingSpot } from "@/data/mock/types";
import {
  computeBillableHours,
  computeBookingPrice,
  type TimeSelection,
} from "@/lib/booking/pricing";

const STORAGE_KEY = "voom-booking-draft-v1";

export type BookingDraft = {
  parkingSlug: ParkingSlug | null;
  startHour: string;
  startMinute: string;
  endHour: string;
  endMinute: string;
  entryCode: string | null;
};

const defaultDraft: BookingDraft = {
  parkingSlug: null,
  startHour: "14",
  startMinute: "00",
  endHour: "16",
  endMinute: "00",
  entryCode: null,
};

function readStored(): BookingDraft {
  if (typeof window === "undefined") return defaultDraft;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultDraft;
    const parsed = JSON.parse(raw) as Partial<BookingDraft>;
    return { ...defaultDraft, ...parsed };
  } catch {
    return defaultDraft;
  }
}

function writeStored(draft: BookingDraft) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    /* ignore quota */
  }
}

type BookingContextValue = {
  draft: BookingDraft;
  parking: ParkingSpot | null;
  selection: TimeSelection;
  billableHours: number;
  pricing: ReturnType<typeof computeBookingPrice> | null;
  setParkingSlug: (slug: ParkingSlug) => void;
  setSelection: (partial: Partial<TimeSelection>) => void;
  /** Simula pago exitoso; devuelve el código generado */
  completeCheckout: () => string;
  resetFlow: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingFlowProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(defaultDraft);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setDraft(readStored());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStored(draft);
  }, [draft, hydrated]);

  const selection: TimeSelection = useMemo(
    () => ({
      startHour: draft.startHour,
      startMinute: draft.startMinute,
      endHour: draft.endHour,
      endMinute: draft.endMinute,
    }),
    [draft.startHour, draft.startMinute, draft.endHour, draft.endMinute],
  );

  const parking = useMemo(() => {
    if (!draft.parkingSlug) return null;
    return getParkingBySlug(draft.parkingSlug) ?? null;
  }, [draft.parkingSlug]);

  const billableHours = useMemo(() => computeBillableHours(selection), [selection]);

  const pricing = useMemo(() => {
    if (!parking) return null;
    return computeBookingPrice(parking.pricePerHourCop, billableHours);
  }, [parking, billableHours]);

  const setParkingSlug = useCallback((slug: ParkingSlug) => {
    setDraft((d) => ({ ...d, parkingSlug: slug, entryCode: null }));
  }, []);

  const setSelection = useCallback((partial: Partial<TimeSelection>) => {
    setDraft((d) => ({
      ...d,
      ...partial,
      entryCode: null,
    }));
  }, []);

  const completeCheckout = useCallback(() => {
    const code = `${1000 + Math.floor(Math.random() * 9000)}`;
    setDraft((d) => {
      const next = { ...d, entryCode: code };
      if (typeof window !== "undefined") writeStored(next);
      return next;
    });
    return code;
  }, []);

  const resetFlow = useCallback(() => {
    setDraft(defaultDraft);
  }, []);

  const value = useMemo(
    () => ({
      draft,
      parking,
      selection,
      billableHours,
      pricing,
      setParkingSlug,
      setSelection,
      completeCheckout,
      resetFlow,
    }),
    [
      draft,
      parking,
      selection,
      billableHours,
      pricing,
      setParkingSlug,
      setSelection,
      completeCheckout,
      resetFlow,
    ],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookingFlow() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBookingFlow must be used within BookingFlowProvider");
  return ctx;
}
