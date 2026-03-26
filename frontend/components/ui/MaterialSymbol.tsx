import { cn } from "@/utils/cn";

type MaterialSymbolProps = {
  name: string;
  className?: string;
  filled?: boolean;
};

export function MaterialSymbol({ name, className, filled }: MaterialSymbolProps) {
  return (
    <span
      className={cn("material-symbols-outlined", filled && "fill-1", className)}
      aria-hidden
    >
      {name}
    </span>
  );
}
