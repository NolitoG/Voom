import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ruta a destino",
};

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
