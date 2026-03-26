"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";
import { localMapAssets, remoteImages } from "@/utils/assets";
import { mobileShellClass } from "@/utils/layout";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

export function ConfirmationClient() {
  const router = useRouter();
  const { parking, draft } = useBookingFlow();

  useEffect(() => {
    if (!parking) router.replace(routes.explore);
  }, [parking, router]);

  if (!parking) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-sm text-slate-500">Redirigiendo…</p>
      </div>
    );
  }

  const code = draft.entryCode ?? "----";

  return (
    <>
      <div className={cn(mobileShellClass, "flex items-center justify-between p-4 pb-2")}>
        <Link
          href={routes.payment}
          className="flex size-12 shrink-0 items-center text-slate-900 dark:text-slate-100"
          aria-label="Volver"
        >
          <MaterialSymbol name="arrow_back" className="text-2xl" />
        </Link>
        <h2 className="flex-1 text-center text-lg font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-slate-100">
          Reserva VOOM
        </h2>
        <div className="size-12 shrink-0" aria-hidden />
      </div>
      <div className={cn(mobileShellClass, "flex flex-col items-center px-4 py-8")}>
        <div className="flex flex-col items-center gap-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MaterialSymbol name="check_circle" className="text-6xl font-bold" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-center text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-slate-100">
              ¡Reserva Confirmada!
            </h1>
            <p className="max-w-[480px] text-center text-base font-normal leading-normal text-slate-500 dark:text-slate-400">
              Todo está listo. Tu lugar en{" "}
              <span className="font-semibold text-primary">{parking.confirmationVenueLine}</span> te está esperando.
            </p>
          </div>
          <Link
            href={routes.route}
            className="flex h-12 min-w-[160px] items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-6 text-sm font-bold leading-normal tracking-[0.015em] text-white shadow-lg shadow-primary/25"
          >
            <MaterialSymbol name="directions" className="text-xl text-white" />
            <span className="truncate">Ver ruta</span>
          </Link>
        </div>
      </div>
      <div className="@container w-full px-4">
        <div
          className={cn(
            mobileShellClass,
            "flex flex-col items-stretch justify-start overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800 @xl:flex-row @xl:items-start",
          )}
        >
          <div
            className="aspect-video w-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${remoteImages.confirmationCard})` }}
          />
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-4 p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xl font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-slate-100">
                  {parking.title}
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Medellín, Colombia</p>
              </div>
              <div className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                ACTIVO
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MaterialSymbol name="location_on" className="shrink-0 text-sm text-slate-400" />
              <p className="text-sm text-slate-500 dark:text-slate-400">{parking.addressLine1}</p>
            </div>
          </div>
        </div>
      </div>
      <div className={cn(mobileShellClass, "flex flex-col items-center px-4 py-6")}>
        <h4 className="py-4 text-center text-xs font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
          TU CÓDIGO DE ENTRADA
        </h4>
        <div className="w-full @container">
          <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-8 shadow-md dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-6">
              <h2 className="text-6xl font-black tracking-widest text-slate-900 dark:text-slate-100">{code}</h2>
            </div>
            <p className="max-w-[240px] text-center text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Usa este código en la entrada para activar tu estadía.
            </p>
          </div>
        </div>
      </div>
      <div className={cn(mobileShellClass, "px-4 pb-12")}>
        <div className="group relative h-32 w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
          <Image
            src={localMapAssets.confirmationSnippet}
            alt="Ubicación en mapa"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 448px"
          />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/40 to-transparent p-4">
            <span className="flex items-center gap-1 text-xs font-bold text-white">
              <MaterialSymbol name="open_in_new" className="text-sm text-white" />
              Abrir en Google Maps
            </span>
          </div>
        </div>
      </div>
      <div className="h-8" />
    </>
  );
}
