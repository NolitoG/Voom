"use client";

import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";

export function ParkingSchedulePreview() {
  const { draft } = useBookingFlow();
  const start = `${draft.startHour}:${draft.startMinute}`;
  const end = `${draft.endHour}:${draft.endMinute}`;

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-1 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Entrada</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-900 dark:text-slate-100">{start}</span>
          <MaterialSymbol name="schedule" className="text-sm text-slate-400" />
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-1 text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Salida</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-slate-900 dark:text-slate-100">{end}</span>
          <MaterialSymbol name="schedule" className="text-sm text-slate-400" />
        </div>
      </div>
    </div>
  );
}
