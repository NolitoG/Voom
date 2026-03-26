"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { AppBottomNav } from "@/components/navigation/AppBottomNav";
import { historyImageUrl } from "@/data/mock/history-images";
import { CURRENT_SESSION, HISTORY_PAST } from "@/data/mock/history";
import { mobileShellClass } from "@/utils/layout";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

type Tab = "active" | "past";

export default function ReservationsPage() {
  const [tab, setTab] = useState<Tab>("active");

  return (
    <div
      className={cn(
        mobileShellClass,
        "relative flex min-h-screen flex-col overflow-hidden bg-background-light shadow-2xl dark:bg-background-dark",
      )}
    >
      <header className="sticky top-0 z-10 border-b border-primary/10 bg-background-light/80 px-4 py-4 backdrop-blur-md dark:bg-background-dark/80">
        <div className="flex items-center justify-between">
          <Link
            href={routes.explore}
            className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-primary/10"
            aria-label="Volver"
          >
            <MaterialSymbol name="arrow_back" />
          </Link>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">Reservations</h1>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-primary/10"
            aria-label="Más"
          >
            <MaterialSymbol name="more_vert" />
          </button>
        </div>
        <div className="mt-6 flex rounded-full bg-primary/5 p-1 dark:bg-primary/10">
          <button
            type="button"
            onClick={() => setTab("active")}
            className={cn(
              "flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              tab === "active"
                ? "bg-primary text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400",
            )}
          >
            Active
          </button>
          <button
            type="button"
            onClick={() => setTab("past")}
            className={cn(
              "flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all",
              tab === "past"
                ? "bg-primary text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400",
            )}
          >
            Past
          </button>
        </div>
      </header>
      <main className="flex-1 space-y-0 overflow-y-auto pb-24">
        <section className={cn("space-y-4 p-4", tab === "past" && "hidden")}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary/70">Current Session</h2>
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-green-500" />
          </div>
          <article className="group relative overflow-hidden rounded-xl border border-primary/10 bg-white shadow-sm transition-all hover:shadow-md dark:bg-slate-900">
            <div className="flex gap-4 p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                <Image
                  src={historyImageUrl(CURRENT_SESSION.imageKey)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                      {CURRENT_SESSION.status}
                    </span>
                    {CURRENT_SESSION.reference ? (
                      <span className="shrink-0 text-xs font-medium text-slate-400">{CURRENT_SESSION.reference}</span>
                    ) : null}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{CURRENT_SESSION.title}</h3>
                  <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                    <MaterialSymbol name="schedule" className="text-xs" />
                    {CURRENT_SESSION.endsAtLabel}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={routes.parkingDetail("provenza")}
                    className="flex-1 rounded-full bg-primary/10 py-2 text-center text-xs font-bold text-primary transition-colors hover:bg-primary/20"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    className="flex size-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    aria-label="Direcciones"
                  >
                    <MaterialSymbol name="directions" className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
        <section className="space-y-4 p-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">History</h2>
          {HISTORY_PAST.map((row) => (
            <article
              key={row.id}
              className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex gap-4 p-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200 dark:bg-slate-800">
                  <Image
                    src={historyImageUrl(row.imageKey)}
                    alt=""
                    fill
                    className="object-cover grayscale opacity-80"
                    sizes="80px"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                          row.statusStyle === "danger" &&
                            "bg-red-100 text-red-500 dark:bg-red-900/30 dark:text-red-400",
                          row.statusStyle === "neutral" &&
                            "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
                          row.statusStyle === "success" &&
                            "bg-primary/10 text-primary",
                        )}
                      >
                        {row.status}
                      </span>
                      <span className="shrink-0 text-xs font-medium text-slate-400">{row.dateLabel}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{row.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{row.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90"
                    >
                      Rebook
                    </button>
                    {row.rating ? (
                      <div className="flex items-center text-amber-500">
                        <MaterialSymbol name="star" className="text-sm" />
                        <span className="ml-0.5 text-xs font-bold">{row.rating}</span>
                      </div>
                    ) : null}
                    {row.showReview ? (
                      <button type="button" className="text-xs font-semibold text-primary">
                        Add Review
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <AppBottomNav variant="saved" active="saved" />
    </div>
  );
}
