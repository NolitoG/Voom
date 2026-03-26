"use client";

import { useEffect } from "react";
import type { ParkingSlug } from "@/data/mock/types";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";

/** Al abrir el detalle, fija el parqueadero activo del flujo mock. */
export function SyncParkingSlug({ slug }: { slug: ParkingSlug }) {
  const { setParkingSlug } = useBookingFlow();

  useEffect(() => {
    setParkingSlug(slug);
  }, [slug, setParkingSlug]);

  return null;
}
