import Link from "next/link";
import { GlassWater, MapPin, Menu } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";

const links = [
  { href: "/#experiencias", label: "Experiencias" },
  { href: "/#tours", label: "Tours" },
  { href: "/#opiniones", label: "Opiniones" },
  { href: "/tours", label: "Reservas" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-4 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/65 px-5 py-3 shadow-[0_15px_40px_-30px_rgba(29,53,87,0.8)] backdrop-blur-xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[var(--color-ink)]">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-red)] text-white">
            <GlassWater size={17} />
          </span>
          <span>
            Tasty Tapas Tours
            <span className="block text-xs font-medium text-[var(--color-ink)]/65">Barcelona</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-[var(--color-ink)]/75 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors duration-300 hover:text-[var(--color-ink)]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-ink)]/10 bg-white px-3 py-1.5 text-xs text-[var(--color-ink)]/80">
            <MapPin size={13} />
            Ciutat Vella
          </span>
          <ButtonLink href="/tours" label="Reservar tour" className="px-5 py-2.5 text-xs" />
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-ink)]/12 text-[var(--color-ink)] md:hidden"
          aria-label="Abrir menú"
          type="button"
        >
          <Menu size={18} />
        </button>
      </div>
    </header>
  );
}
