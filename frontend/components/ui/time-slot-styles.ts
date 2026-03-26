import { cn } from "@/utils/cn";

export function timeSlotButtonClass(selected: boolean) {
  return cn(
    "flex h-12 items-center justify-center text-sm font-medium transition-colors",
    selected
      ? "rounded-xl bg-primary font-bold text-white shadow-lg shadow-primary/30"
      : "text-slate-400 dark:text-slate-500",
  );
}
