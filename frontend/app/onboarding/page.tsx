import type { Metadata } from "next";
import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { routes } from "@/utils/routes";
import { localMapAssets } from "@/utils/assets";

export const metadata: Metadata = {
  title: "Encuentra parqueadero fácil",
};

export default function OnboardingPage() {
  return (
    <div className="relative mx-auto flex h-screen w-full max-w-[480px] flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      <div className="z-10 flex items-center justify-between p-6">
        <div className="flex w-12 items-center text-primary">
          <MaterialSymbol name="menu" className="text-3xl" />
        </div>
        <h2 className="flex-1 pr-12 text-center text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          VOOM
        </h2>
      </div>
      <div className="@container flex flex-1 flex-col items-center justify-center px-6">
        <div className="relative mb-8 h-full w-full max-h-[397px]">
          <div className="absolute inset-0 overflow-hidden rounded-xl border border-primary/10 bg-primary/5">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `url(${localMapAssets.home})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <div className="flex items-center justify-center rounded-full bg-primary p-3 text-white shadow-lg shadow-primary/40">
                <MaterialSymbol name="directions_car" className="text-3xl text-white" />
              </div>
              <div className="mt-[-2px] h-4 w-1 rounded-full bg-primary" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-light via-transparent to-transparent dark:from-background-dark" />
          </div>
        </div>
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
            Encuentra <span className="text-primary">parqueadero</span> fácil
          </h1>
          <p className="text-lg font-normal leading-relaxed text-slate-600 dark:text-slate-400">
            La forma más rápida y segura de parquear en Medellín y el Valle de Aburrá.
          </p>
        </div>
        <div className="flex flex-row items-center justify-center gap-3 py-10">
          <div className="h-2.5 w-6 rounded-full bg-primary" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
      </div>
      <div className="w-full space-y-4 p-6 pb-12">
        <Link
          href={routes.register}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-5 text-lg font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-blue-700"
        >
          Empezar
          <MaterialSymbol name="arrow_forward" className="text-white" />
        </Link>
        <Link
          href={routes.login}
          className="block w-full rounded-xl bg-slate-200 py-4 text-center text-base font-semibold text-slate-700 transition-all dark:bg-slate-800 dark:text-slate-300"
        >
          Ya tengo cuenta
        </Link>
      </div>
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
    </div>
  );
}
