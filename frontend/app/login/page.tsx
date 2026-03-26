import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { remoteImages } from "@/utils/assets";
import { routes } from "@/utils/routes";

export const metadata: Metadata = {
  title: "Bienvenido",
};

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-x-hidden bg-background-light p-4 dark:bg-background-dark">
      <div className="flex w-full max-w-[480px] items-center justify-between py-4">
        <Link
          href={routes.onboarding}
          className="flex size-12 shrink-0 items-center justify-start text-slate-900 dark:text-slate-100"
          aria-label="Volver"
        >
          <MaterialSymbol name="arrow_back" className="cursor-pointer" />
        </Link>
        <h2 className="flex-1 pr-12 text-center text-xl font-bold uppercase tracking-widest leading-tight tracking-[-0.015em] text-slate-900 dark:text-slate-100">
          VOOM
        </h2>
      </div>
      <div className="flex w-full max-w-[480px] flex-grow flex-col items-center justify-center gap-8">
        <div className="w-full @container">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg shadow-primary/10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
            <Image
              src={remoteImages.loginHero}
              alt="Arquitectura moderna de parqueadero urbano"
              fill
              className="object-cover mix-blend-overlay"
              sizes="(max-width: 480px) 100vw, 480px"
              priority
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-white/90 p-6 shadow-2xl dark:bg-slate-900/90">
                <MaterialSymbol name="local_parking" className="text-5xl text-primary" />
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Bienvenido a VOOM
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400">Parqueo urbano de forma simple y rápida.</p>
        </div>
        <div className="flex w-full flex-col gap-4 pt-4">
          <button
            type="button"
            className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-slate-200 bg-white px-6 font-bold text-slate-900 shadow-sm transition-all hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Image src={remoteImages.googleLogo} alt="" width={24} height={24} className="h-6 w-6" />
            <span>Continuar con Google</span>
          </button>
          <Link
            href={routes.loginEmail}
            className="flex h-14 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-6 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
          >
            <MaterialSymbol name="mail" className="text-white" />
            <span>Continuar con Correo</span>
          </Link>
          <Link
            href={routes.loginEmail}
            className="flex h-14 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full bg-transparent px-6 font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <span>Iniciar sesión con Usuario</span>
          </Link>
        </div>
      </div>
      <div className="w-full max-w-[480px] py-8 text-center">
        <p className="font-medium text-slate-500 dark:text-slate-400">
          ¿No tienes una cuenta?{" "}
          <Link href={routes.register} className="font-bold text-primary hover:underline">
            Regístrate
          </Link>
        </p>
        <div className="mt-6 flex justify-center gap-6 text-xs uppercase tracking-widest text-slate-400">
          <span className="cursor-pointer hover:text-primary">TÉRMINOS</span>
          <span className="cursor-pointer hover:text-primary">PRIVACIDAD</span>
          <span className="cursor-pointer hover:text-primary">AYUDA</span>
        </div>
      </div>
    </div>
  );
}
