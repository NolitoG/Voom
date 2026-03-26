"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { useBookingFlow } from "@/components/providers/BookingFlowProvider";
import { remoteImages } from "@/utils/assets";
import { mobileShellClass } from "@/utils/layout";
import { formatCop } from "@/utils/money";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

export default function PaymentPage() {
  const router = useRouter();
  const { parking, pricing, completeCheckout } = useBookingFlow();
  const [method, setMethod] = useState<"pse">("pse");

  useEffect(() => {
    if (!parking || !pricing) router.replace(routes.explore);
  }, [parking, pricing, router]);

  if (!parking || !pricing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-light dark:bg-background-dark">
        <p className="text-sm text-slate-500">Cargando…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background-light p-4 font-display text-slate-900 dark:bg-background-dark dark:text-slate-100">
      <div
        className={cn(
          mobileShellClass,
          "overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900",
        )}
      >
        <div className="flex items-center gap-4 border-b border-slate-100 p-6 dark:border-slate-800">
          <Link
            href={routes.timeSelection}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition-colors hover:bg-primary/10 dark:bg-slate-800"
            aria-label="Volver"
          >
            <MaterialSymbol name="arrow_back" className="text-slate-600 dark:text-slate-300" />
          </Link>
          <h1 className="text-xl font-bold">Confirmar Pago</h1>
        </div>
        <div className="space-y-8 p-6">
          <section>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Método de pago
            </h2>
            <div className="space-y-3">
              <label className="relative flex cursor-pointer items-center rounded border-2 border-primary bg-primary/5 p-4">
                <input
                  type="radio"
                  name="payment_method"
                  checked={method === "pse"}
                  onChange={() => setMethod("pse")}
                  className="hidden"
                />
                <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white p-2 shadow-sm">
                  <Image
                    src={remoteImages.pseLogo}
                    alt="PSE"
                    width={40}
                    height={40}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 dark:text-white">PSE</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Pagos Seguros en Línea</p>
                </div>
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                </div>
              </label>
            </div>
          </section>
          <section className="rounded-lg bg-slate-50 p-6 dark:bg-slate-800/50">
            <h2 className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Resumen · {parking.listTitle}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Horas de servicio</span>
                <span className="font-medium">{formatCop(pricing.subtotalCop)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Tarifa de servicio</span>
                <span className="font-medium">{formatCop(pricing.serviceFeeCop)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-slate-700">
                <span className="text-lg font-bold text-slate-900 dark:text-slate-100">Total</span>
                <div className="text-right">
                  <span className="block text-2xl font-black text-primary">{formatCop(pricing.totalCop)}</span>
                  <span className="text-[10px] font-bold uppercase text-slate-400">COP</span>
                </div>
              </div>
            </div>
          </section>
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                completeCheckout();
                router.push(routes.confirmation);
              }}
              className="flex w-full items-center justify-center gap-2 rounded bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              <MaterialSymbol name="lock" className="text-sm text-white" />
              Pagar y reservar
            </button>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <MaterialSymbol name="verified_user" className="text-sm" />
              <span>Pago encriptado de punto a punto</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-6 bg-slate-100 p-4 opacity-60 grayscale transition-all hover:grayscale-0 dark:bg-slate-900/80">
          <Image src={remoteImages.visa} alt="Visa" width={48} height={16} className="h-4 w-auto object-contain" />
          <Image src={remoteImages.mastercard} alt="Mastercard" width={48} height={16} className="h-4 w-auto object-contain" />
          <Image src={remoteImages.paypal} alt="PayPal" width={48} height={16} className="h-4 w-auto object-contain" />
        </div>
      </div>
    </div>
  );
}
