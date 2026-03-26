"use client";

import type { ReactNode } from "react";
import { BookingFlowProvider } from "@/components/providers/BookingFlowProvider";

export function AppProviders({ children }: { children: ReactNode }) {
  return <BookingFlowProvider>{children}</BookingFlowProvider>;
}
