import type { Metadata } from "next";
import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { AppBottomNav } from "@/components/navigation/AppBottomNav";
import { MAP_DECOR_MARKERS } from "@/data/mock/map";
import { listParkingForExplore } from "@/data/mock/parking";
import { localMapAssets } from "@/utils/assets";
import { mobileShellClass } from "@/utils/layout";
import { formatCop } from "@/utils/money";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

export const metadata: Metadata = {
  title: "Explorar",
};

function MapPricePin({
  top,
  left,
  price,
  variant,
}: {
  top: string;
  left: string;
  price: string;
  variant: "primary" | "muted";
}) {
  const isPrimary = variant === "primary";
  return (
    <div className="absolute flex flex-col items-center" style={{ top, left }}>
      <div
        className={cn(
          "rounded-full border-2 border-white px-3 py-1 text-sm font-bold text-white shadow-lg",
          isPrimary ? "bg-primary" : "bg-slate-700",
        )}
      >
        {price}
      </div>
      <div className={cn("h-2 w-1", isPrimary ? "bg-primary" : "bg-slate-700")} />
    </div>
  );
}

export default function ExplorePage() {
  const spots = listParkingForExplore();

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${localMapAssets.home})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      >
        <div className="pointer-events-none absolute inset-0 bg-primary/10" />
        {spots.map((s) => (
          <MapPricePin
            key={s.slug}
            top={s.mapPosition.top}
            left={s.mapPosition.left}
            price={s.mapPinPrice}
            variant={s.mapPinVariant}
          />
        ))}
        {MAP_DECOR_MARKERS.map((m) => (
          <MapPricePin key={m.label} top={m.top} left={m.left} price={m.label} variant={m.variant} />
        ))}
      </div>
      <div className={cn("relative z-10 flex flex-col space-y-3 p-4", mobileShellClass)}>
        <div className="flex items-center justify-between">
          <div className="rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-md dark:bg-slate-800/90">
            <MaterialSymbol name="account_circle" className="text-primary" />
          </div>
          <div className="rounded-full bg-white/90 px-4 py-2 shadow-lg backdrop-blur-md dark:bg-slate-800/90">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-primary">VOOM</h2>
          </div>
          <div className="rounded-full bg-white/90 p-2 shadow-lg backdrop-blur-md dark:bg-slate-800/90">
            <MaterialSymbol name="notifications" className="text-slate-700 dark:text-slate-200" />
          </div>
        </div>
        <div className="w-full">
          <label className="flex h-14 w-full flex-col">
            <div className="flex h-full w-full flex-1 items-stretch rounded-xl shadow-xl">
              <div className="flex items-center justify-center rounded-l-xl border-none bg-white pl-4 text-slate-400 dark:bg-slate-800">
                <MaterialSymbol name="search" />
              </div>
              <input
                className="form-input h-full min-w-0 flex-1 rounded-r-xl border-none bg-white px-4 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:ring-0 dark:bg-slate-800 dark:text-slate-100"
                placeholder="¿Dónde parquear?"
                name="q"
                autoComplete="off"
              />
            </div>
          </label>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {["Precio", "Distancia", "Tipo"].map((label) => (
            <button
              key={label}
              type="button"
              className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white px-4 shadow-md text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <span className="text-sm font-semibold">{label}</span>
              <MaterialSymbol name="expand_more" className="text-base" />
            </button>
          ))}
        </div>
      </div>
      <div className="relative z-10 mt-auto">
        <div className="flex flex-col items-end gap-3 p-4">
          <div className="flex flex-col overflow-hidden rounded-full border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              className="border-b border-slate-200 p-3 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700"
            >
              <MaterialSymbol name="add" />
            </button>
            <button type="button" className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700">
              <MaterialSymbol name="remove" />
            </button>
          </div>
          <button
            type="button"
            className="flex items-center justify-center rounded-full bg-primary p-3 text-white shadow-xl transition-colors hover:bg-primary/90"
          >
            <MaterialSymbol name="near_me" className="text-white" />
          </button>
        </div>
        <div className="rounded-t-xl bg-white pb-0 pt-2 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:bg-slate-900">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-700" />
          <div className={cn("px-5 pb-4", mobileShellClass)}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Cerca de ti</h3>
              <span className="text-sm font-semibold text-primary">Ver todos</span>
            </div>
            <div className="space-y-4">
              {spots.map((s) => {
                const inner = (
                  <>
                    <div
                      className={cn(
                        "flex h-16 w-16 items-center justify-center rounded-lg text-primary",
                        s.isFull ? "bg-slate-200 text-slate-400 dark:bg-slate-700" : "bg-primary/10",
                      )}
                    >
                      <MaterialSymbol name="local_parking" className="text-3xl" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-slate-900 dark:text-slate-100">{s.listTitle}</h4>
                      <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                        <MaterialSymbol name="location_on" className="shrink-0 text-xs" />
                        <span className="truncate">{s.distanceFromUser}</span>
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        {s.isFull ? (
                          <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase text-red-700 dark:bg-red-900/30 dark:text-red-400">
                            Lleno
                          </span>
                        ) : (
                          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold uppercase text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            {s.spotsAvailable} cupos
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className={cn("text-lg font-bold", s.isFull ? "text-slate-400" : "text-primary")}>
                        {formatCop(s.pricePerHourCop)}
                      </p>
                      <p className="text-[10px] font-medium text-slate-400">por hora</p>
                    </div>
                  </>
                );
                const cardClass =
                  "flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50";
                return s.isFull ? (
                  <div key={s.slug} className={cn(cardClass, "opacity-60")}>
                    {inner}
                  </div>
                ) : (
                  <Link key={s.slug} href={routes.parkingDetail(s.slug)} className={cardClass}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <AppBottomNav variant="main" active="explore" />
      </div>
    </div>
  );
}
