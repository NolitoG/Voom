"use client";

import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";
import { formatCop } from "@/utils/money";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

type ParkingReserveBarProps = {
  className?: string;
};

export function ParkingReserveBar({ className }: ParkingReserveBarProps) {
  const { pricing, billableHours } = useBookingFlow();

  if (!pricing) return null;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 mx-auto flex max-w-md items-center gap-4 border-t border-slate-200 bg-white/80 px-5 py-6 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80",
        className,
      )}
    >
      <div className="min-w-0 flex-shrink-0">
        <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
          Total ({billableHours}h)
        </p>
        <p className="text-xl font-black text-slate-900 dark:text-slate-100">{formatCop(pricing.subtotalCop)}</p>
      </div>
      <Link
        href={routes.timeSelection}
        className="flex h-14 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-lg font-bold text-white shadow-lg shadow-primary/30 transition-transform active:scale-95"
      >
        Reservar cupo
        <MaterialSymbol name="arrow_forward" className="text-white" />
      </Link>
    </div>
  );
}
