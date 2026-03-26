import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ParkingReserveBar } from "@/components/booking/ParkingReserveBar";
import { ParkingSchedulePreview } from "@/components/booking/ParkingSchedulePreview";
import { SyncParkingSlug } from "@/components/booking/SyncParkingSlug";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { getParkingBySlug, PARKING_SLUGS } from "@/data/mock/parking";
import { localMapAssets, remoteImages } from "@/utils/assets";
import { cn } from "@/utils/cn";
import { mobileShellClass } from "@/utils/layout";
import { formatCop } from "@/utils/money";
import { routes } from "@/utils/routes";

const FEATURE_PILLS = [
  { icon: "visibility", label: "CCTV" },
  { icon: "ev_station", label: "Carga EV" },
  { icon: "roofing", label: "Techado" },
  { icon: "verified_user", label: "Seguro" },
] as const;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PARKING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const spot = getParkingBySlug(slug);
  if (!spot) return { title: "Parqueadero" };
  return { title: spot.title };
}

export default async function ParkingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const spot = getParkingBySlug(slug);
  if (!spot) notFound();

  return (
    <div className="bg-background-light dark:bg-background-dark">
      <SyncParkingSlug slug={spot.slug} />
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 bg-background-light/80 p-4 backdrop-blur-md dark:border-slate-800 dark:bg-background-dark/80">
        <Link
          href={routes.explore}
          className="cursor-pointer rounded-full p-2 text-primary transition-colors hover:bg-primary/10"
          aria-label="Volver al mapa"
        >
          <MaterialSymbol name="arrow_back" />
        </Link>
        <h2 className="min-w-0 flex-1 truncate px-4 text-center text-lg font-bold leading-tight text-slate-900 dark:text-slate-100">
          {spot.title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 text-slate-900 dark:bg-slate-800/50 dark:text-slate-100"
            aria-label="Compartir"
          >
            <MaterialSymbol name="share" className="text-[20px]" />
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 text-slate-900 dark:bg-slate-800/50 dark:text-slate-100"
            aria-label="Favorito"
          >
            <MaterialSymbol name="favorite" className="text-[20px]" />
          </button>
        </div>
      </nav>
      <main className={cn("pb-32", mobileShellClass)}>
        <div className="@container">
          <div className="p-0 sm:p-4">
            <div className="relative min-h-80 w-full overflow-hidden bg-slate-200 shadow-lg dark:bg-slate-800 sm:rounded-xl">
              <Image
                src={remoteImages.detailHero}
                alt={spot.heroAlt}
                fill
                className="object-cover mix-blend-overlay"
                sizes="(max-width: 768px) 100vw, 448px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
            </div>
          </div>
        </div>
        <div className="px-5 pt-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{spot.title}</h1>
              <p className="mt-1 flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <MaterialSymbol name="location_on" className="shrink-0 text-sm" />
                <span className="min-w-0">{spot.addressLine1}</span>
              </p>
            </div>
            {spot.isFull ? (
              <div className="shrink-0 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-400">
                Lleno
              </div>
            ) : (
              <div className="flex shrink-0 items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                {spot.spotsAvailable} cupos disponibles
              </div>
            )}
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <h3 className="text-3xl font-bold text-primary">{formatCop(spot.pricePerHourCop)} COP</h3>
            <span className="font-medium text-slate-500 dark:text-slate-400">/ hr</span>
          </div>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 py-6">
          {FEATURE_PILLS.map(({ icon, label }) => (
            <div
              key={label}
              className="flex min-w-[80px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800"
            >
              <MaterialSymbol name={icon} className="mb-1 text-primary" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </span>
            </div>
          ))}
        </div>
        <div className="px-5 py-2">
          <h4 className="mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">Selecciona tu horario</h4>
          <ParkingSchedulePreview />
        </div>
        <div className="px-5 py-6">
          <h4 className="mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">Ubicación</h4>
          <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-200 shadow-sm dark:border-slate-700">
            <Image
              src={localMapAssets.detail}
              alt="Mapa de calles de Medellín"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 448px"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="rounded-full border-2 border-white bg-primary p-2 text-white shadow-lg">
                <MaterialSymbol name="directions_car" className="text-white" />
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Distancia: <span className="font-bold text-slate-900 dark:text-slate-100">{spot.distanceKm} km</span>
            </p>
            <button type="button" className="flex items-center gap-1 text-sm font-bold text-primary">
              Ver en mapas
              <MaterialSymbol name="open_in_new" className="text-sm" />
            </button>
          </div>
        </div>
        <div className="px-5 py-2">
          <h4 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-100">Información</h4>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{spot.description}</p>
        </div>
      </main>
      {!spot.isFull ? <ParkingReserveBar /> : null}
    </div>
  );
}
