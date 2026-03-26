import Link from "next/link";
import type { ReactNode } from "react";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { cn } from "@/utils/cn";

type ScreenHeaderProps = {
  backHref: string;
  title: string;
  backAriaLabel?: string;
  titleClassName?: string;
  end?: ReactNode;
  className?: string;
};

export function ScreenHeader({
  backHref,
  title,
  backAriaLabel = "Volver",
  titleClassName,
  end,
  className,
}: ScreenHeaderProps) {
  return (
    <header className={cn("grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-2 px-4 py-3", className)}>
      <Link
        href={backHref}
        className="flex size-10 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-primary/10 dark:text-slate-100"
        aria-label={backAriaLabel}
      >
        <MaterialSymbol name="arrow_back" />
      </Link>
      <h1
        className={cn(
          "min-w-0 truncate text-center text-lg font-bold leading-tight text-slate-900 dark:text-slate-100",
          titleClassName,
        )}
      >
        {title}
      </h1>
      <div className="flex justify-end">{end ?? <span className="inline-block size-10" aria-hidden />}</div>
    </header>
  );
}
