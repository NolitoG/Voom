import type { Metadata } from "next";
import { ConfirmationClient } from "./ConfirmationClient";

export const metadata: Metadata = {
  title: "Reserva confirmada",
};

export default function ConfirmationPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <ConfirmationClient />
    </div>
  );
}
