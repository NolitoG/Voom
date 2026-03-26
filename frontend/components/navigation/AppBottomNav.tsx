import Link from "next/link";
import { MaterialSymbol } from "@/components/ui/MaterialSymbol";
import { routes } from "@/utils/routes";
import { cn } from "@/utils/cn";

export type MainNavKey = "explore" | "reservations" | "favorites" | "profile";
export type SavedNavKey = "explore" | "saved" | "activity" | "profile";
export type RouteNavKey = "explore" | "favorites" | "routes" | "profile";

type AppBottomNavProps =
  | { variant: "main"; active: MainNavKey; className?: string }
  | { variant: "saved"; active: SavedNavKey; className?: string }
  | { variant: "route"; active: RouteNavKey; className?: string };

const navItemBase = "flex flex-col items-center gap-1";
const labelActive = "text-[10px] font-bold";
const labelIdle = "text-[10px] font-medium";

export function AppBottomNav(props: AppBottomNavProps) {
  if (props.variant === "saved") {
    const { active, className } = props;
    return (
      <nav
        className={cn(
          "absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between border-t border-slate-200 bg-white/80 px-6 py-2 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/80",
          className,
        )}
      >
        <Link href={routes.explore} className={cn(navItemBase, "text-slate-400 dark:text-slate-500")}>
          <MaterialSymbol name="explore" />
          <span className={labelIdle}>Explore</span>
        </Link>
        <Link
          href={routes.reservations}
          className={cn(navItemBase, active === "saved" ? "text-primary" : "text-slate-400 dark:text-slate-500")}
        >
          <MaterialSymbol name="bookmark" filled={active === "saved"} className={active === "saved" ? "fill-1" : undefined} />
          <span className={active === "saved" ? labelActive : labelIdle}>Saved</span>
        </Link>
        <div className="relative -top-6">
          <Link
            href={routes.explore}
            className="flex size-12 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-background-light dark:ring-background-dark"
            aria-label="Nueva búsqueda"
          >
            <MaterialSymbol name="add" className="text-white" />
          </Link>
        </div>
        <Link href={routes.reservations} className={cn(navItemBase, "text-slate-400 dark:text-slate-500")}>
          <MaterialSymbol name="history" />
          <span className={labelIdle}>Activity</span>
        </Link>
        <Link href={routes.login} className={cn(navItemBase, "text-slate-400 dark:text-slate-500")}>
          <MaterialSymbol name="person" />
          <span className={labelIdle}>Profile</span>
        </Link>
      </nav>
    );
  }

  if (props.variant === "route") {
    const { active, className } = props;
    const items: { key: RouteNavKey; href: string; icon: string; label: string }[] = [
      { key: "explore", href: routes.explore, icon: "explore", label: "Explorar" },
      { key: "favorites", href: routes.explore, icon: "favorite", label: "Favoritos" },
      { key: "routes", href: routes.route, icon: "map", label: "Rutas" },
      { key: "profile", href: routes.login, icon: "person", label: "Perfil" },
    ];
    return (
      <nav
        className={cn(
          "z-40 flex items-center justify-between border-t border-slate-200 bg-background-light px-6 py-3 dark:border-slate-800 dark:bg-background-dark",
          className,
        )}
      >
        {items.map(({ key, href, icon, label }) => {
          const isOn = key === active;
          return (
            <Link
              key={key}
              href={href}
              className={cn(
                navItemBase,
                isOn ? "text-primary" : "text-slate-400 dark:text-slate-500",
              )}
            >
              <MaterialSymbol name={icon} />
              <span className="text-[10px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  const { active, className } = props;
  const items: { key: MainNavKey; href: string; icon: string; label: string }[] = [
    { key: "explore", href: routes.explore, icon: "explore", label: "Explorar" },
    { key: "reservations", href: routes.reservations, icon: "calendar_today", label: "Reservas" },
    { key: "favorites", href: routes.explore, icon: "favorite", label: "Favoritos" },
    { key: "profile", href: routes.login, icon: "person", label: "Perfil" },
  ];

  return (
    <nav
      className={cn(
        "flex items-center justify-around border-t border-slate-100 bg-white/80 py-3 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/80",
        className,
      )}
    >
      {items.map(({ key, href, icon, label }) => {
        const isOn = key === active;
        return (
          <Link
            key={key}
            href={href}
            className={cn(navItemBase, isOn ? "text-primary" : "text-slate-400 dark:text-slate-500")}
          >
            <MaterialSymbol name={icon} filled={isOn} className={isOn ? "fill-1" : undefined} />
            <span className={isOn ? labelActive : labelIdle}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
