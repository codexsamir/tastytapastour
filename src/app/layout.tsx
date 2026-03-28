import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tastytapastoursbarcelona.com"),
  title: "Tasty Tapas Tours Barcelona | Tapas Tour Barcelona",
  description:
    "Tours de tapas en Barcelona con guía local, 10+ degustaciones y ambiente social premium en Ciutat Vella.",
  keywords: ["tapas tour Barcelona", "food tours Barcelona", "tour gastronómico Barcelona"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${body.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full bg-[var(--color-cream)] font-sans text-[var(--color-ink)]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
