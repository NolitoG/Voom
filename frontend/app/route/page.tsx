"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { AppBottomNav } from "@/components/navigation/AppBottomNav";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";
import { localMapAssets } from "@/utils/assets";
import { mobileShellClass } from "@/utils/layout";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

export default function RoutePage() {
  const router = useRouter();
  const { parking } = useBookingFlow();

  useEffect(() => {
    if (!parking) router.replace(routes.explore);
  }, [parking, router]);

  const title = parking?.title ?? "Destino";
  const km = parking?.distanceKm ?? 2.4;

  return (
    <div
      className={cn(
        mobileShellClass,
        "relative flex h-screen flex-col overflow-hidden border-x border-slate-200 bg-background-light shadow-2xl dark:border-slate-800 dark:bg-background-dark",
      )}
    >
      <header className="absolute left-0 right-0 top-0 z-20 border-b border-slate-200/50 bg-background-light/80 px-4 pb-4 pt-6 backdrop-blur-md dark:border-slate-700/50 dark:bg-background-dark/80">
        <div className="flex items-center gap-4">
          <Link
            href={routes.confirmation}
            className="flex size-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            aria-label="Volver"
          >
            <MaterialSymbol name="arrow_back" />
          </Link>
          <div className="min-w-0 flex flex-col">
            <h1 className="truncate text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-100">
              Ruta a {parking?.confirmationVenueLine ?? "destino"}
            </h1>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Voom Navigation
            </p>
          </div>
        </div>
      </header>
      <div className="relative min-h-0 flex-1 overflow-hidden bg-slate-200 dark:bg-slate-900">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${localMapAssets.route})` }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden />
        <div className="absolute right-4 top-24 z-20 flex flex-col gap-2">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-xl bg-white text-slate-700 shadow-lg dark:bg-slate-800 dark:text-slate-200"
            aria-label="Capas"
          >
            <MaterialSymbol name="layers" />
          </button>
          <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-lg dark:bg-slate-800">
            <button
              type="button"
              className="flex size-11 items-center justify-center border-b border-slate-100 text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              <MaterialSymbol name="add" />
            </button>
            <button type="button" className="flex size-11 items-center justify-center text-slate-700 dark:text-slate-200">
              <MaterialSymbol name="remove" />
            </button>
          </div>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-xl bg-primary text-white shadow-lg"
            aria-label="Mi ubicación"
          >
            <MaterialSymbol name="my_location" className="text-white" />
          </button>
        </div>
      </div>
      <div className="z-30 shrink-0 p-4">
        <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex flex-col">
              <div className="mb-1 flex items-center gap-2">
                <MaterialSymbol name="near_me" className="text-lg text-primary" />
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">En camino</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Medellín, Colombia • {km} km
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end">
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">8 min</span>
              <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                <span className="flex size-1.5 rounded-full bg-emerald-500" />
                Tráfico fluido
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="flex h-14 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-primary font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 active:scale-95"
            >
              <MaterialSymbol name="navigation" className="text-2xl text-white" />
              <span>Iniciar navegación</span>
            </button>
            <button
              type="button"
              className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-all active:scale-95 dark:bg-slate-800 dark:text-slate-300"
              aria-label="Más opciones"
            >
              <MaterialSymbol name="more_horiz" className="text-2xl" />
            </button>
          </div>
        </div>
        <div className="h-6" />
      </div>
      <AppBottomNav variant="route" active="routes" />
    </div>
  );
}
