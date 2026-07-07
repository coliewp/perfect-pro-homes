import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "David's Home Repairs | Home Repair & Renovation in Newton, MA",
  description:
    "Modern home repair website for David's Home Repairs. Demolition, drywall and painting, floor work, carpentry, and general handyman solutions.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="m-0 bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
