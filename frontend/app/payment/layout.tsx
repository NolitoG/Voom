import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function PaymentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
