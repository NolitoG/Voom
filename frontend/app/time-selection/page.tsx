"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { TimeWheelColumn } from "@/components/booking/TimeWheelColumn";
import { ScreenHeader } from "@/components/layout/ScreenHeader";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";
import { HOURS_END, HOURS_START, MINUTES_END, MINUTES_START } from "@/data/mock/time-options";
import { formatDurationLabel } from "@/lib/booking/pricing";
import { cn } from "@/utils/cn";
import { mobileShellClass } from "@/utils/layout";
import { formatCop } from "@/utils/money";
import { routes } from "@/utils/routes";

export default function TimeSelectionPage() {
  const router = useRouter();
  const { parking, draft, setSelection, billableHours, pricing } = useBookingFlow();

  useEffect(() => {
    if (!parking) router.replace(routes.explore);
  }, [parking, router]);

  if (!parking || !pricing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-sm text-slate-500">Cargando…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light font-display text-slate-900 dark:bg-background-dark dark:text-slate-100">
      <div
        className={cn(
          mobileShellClass,
          "flex min-h-screen flex-col bg-background-light dark:bg-background-dark",
        )}
      >
        <ScreenHeader
          backHref={routes.parkingDetail(parking.slug)}
          title="Seleccionar horario"
          className="sticky top-0 z-10 bg-background-light/80 backdrop-blur-md dark:bg-background-dark/80"
        />
        <main className="flex-1 px-4 pb-40">
          <section className="mt-2">
            <h2 className="mb-3 px-1 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Punto de encuentro
            </h2>
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MaterialSymbol name="map" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">{parking.addressLine1}</p>
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{parking.meetingPointNote}</p>
              </div>
            </div>
          </section>
          <section className="mt-8">
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hora de inicio
              </h2>
              <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">Hoy</span>
            </div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
              <TimeWheelColumn
                values={HOURS_START}
                selected={draft.startHour}
                onSelect={(startHour) => setSelection({ startHour })}
              />
              <TimeWheelColumn
                values={MINUTES_START}
                selected={draft.startMinute}
                onSelect={(startMinute) => setSelection({ startMinute })}
              />
            </div>
          </section>
          <section className="mt-6">
            <div className="mb-3 px-1">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hora de finalización
              </h2>
            </div>
            <div className="flex gap-2">
              <TimeWheelColumn
                values={HOURS_END}
                selected={draft.endHour}
                onSelect={(endHour) => setSelection({ endHour })}
              />
              <TimeWheelColumn
                values={MINUTES_END}
                selected={draft.endMinute}
                onSelect={(endMinute) => setSelection({ endMinute })}
              />
            </div>
          </section>
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-4">
            <MaterialSymbol name="schedule" className="text-primary" />
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Tu reserva durará{" "}
              <span className="font-bold text-primary">{formatDurationLabel(billableHours)}</span>.
            </p>
          </div>
        </main>
        <footer className="fixed bottom-0 left-0 right-0 rounded-t-3xl border-t border-slate-200 bg-white/80 p-4 shadow-2xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className={mobileShellClass}>
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex flex-col">
                <span className="text-xs font-medium uppercase tracking-tight text-slate-500 dark:text-slate-400">
                  Total a pagar
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {formatCop(pricing.subtotalCop)} COP
                </span>
              </div>
              <div className="text-right">
                <span className="rounded-lg bg-primary/10 px-2 py-1 text-xs font-bold text-primary">
                  {formatCop(parking.pricePerHourCop)} / hora
                </span>
              </div>
            </div>
            <Link
              href={routes.payment}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              Continuar al pago
              <MaterialSymbol name="arrow_forward" className="text-[20px] text-white" />
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
