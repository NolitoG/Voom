"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { routes } from "@/utils/routes";

export default function RegisterPage() {
  const router = useRouter();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    router.push(routes.explore);
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-4 pb-10 pt-4">
        <div className="flex items-center justify-between py-4">
          <Link
            href={routes.onboarding}
            className="flex size-12 shrink-0 items-center justify-start text-slate-900 dark:text-slate-100"
            aria-label="Volver"
          >
            <MaterialSymbol name="arrow_back" className="cursor-pointer" />
          </Link>
          <h2 className="flex-1 pr-12 text-center text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            VOOM
          </h2>
        </div>

        <div className="mt-4 space-y-2 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Crea tu cuenta
          </h1>
          <p className="text-base text-slate-500 dark:text-slate-400">
            Regístrate con tu correo para empezar a parquear.
          </p>
        </div>

        <form onSubmit={onSubmit} className="mt-10 flex flex-col gap-5">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nombre completo</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="María Gómez"
              className="h-14 rounded-2xl border border-slate-200 bg-white px-4 text-base text-slate-900 shadow-sm outline-none ring-primary focus:border-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Correo electrónico</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="tu@correo.com"
              className="h-14 rounded-2xl border border-slate-200 bg-white px-4 text-base text-slate-900 shadow-sm outline-none ring-primary focus:border-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Contraseña</span>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              placeholder="Mínimo 6 caracteres"
              className="h-14 rounded-2xl border border-slate-200 bg-white px-4 text-base text-slate-900 shadow-sm outline-none ring-primary focus:border-primary focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>

          <button
            type="submit"
            className="mt-4 flex h-14 w-full items-center justify-center rounded-full bg-primary font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
          >
            Crear cuenta
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          ¿Ya tienes cuenta?{" "}
          <Link href={routes.login} className="font-bold text-primary hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
