"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock3, Sparkles } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { tours } from "@/lib/data";
import type { Tour } from "@/lib/types";

type Filter = "Todos" | "Tour" | "Privado" | "Grupo" | "Experiencia";

const filters: Filter[] = ["Todos", "Tour", "Privado", "Grupo", "Experiencia"];

function matchesFilter(tour: Tour, filter: Filter) {
  if (filter === "Todos") return true;
  return tour.category === filter;
}

export function ToursShowcase() {
  const [filter, setFilter] = useState<Filter>("Todos");

  const visibleTours = useMemo(() => tours.filter((tour) => matchesFilter(tour, filter)).slice(0, 6), [filter]);

  return (
    <section id="tours" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Oferta"
            title="Elige tu ritmo, nosotros cuidamos cada detalle"
            description="Desde rutas sociales de almuerzo o cena hasta experiencias privadas premium. Todo diseñado para reservar en minutos."
          />
        </Reveal>

        <Reveal delay={100} className="mt-8 flex flex-wrap gap-2.5">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                filter === item
                  ? "bg-[var(--color-navy)] text-white shadow-[0_18px_30px_-22px_rgba(29,53,87,0.95)]"
                  : "border border-[var(--color-ink)]/12 bg-white/70 text-[var(--color-ink)]/75 hover:border-[var(--color-red)]/25"
              }`}
            >
              {item}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleTours.map((tour, index) => (
            <Reveal
              key={tour.id}
              delay={index * 80}
              className="group overflow-hidden rounded-[1.7rem] border border-[var(--color-ink)]/10 bg-white shadow-[0_26px_45px_-40px_rgba(29,53,87,0.9)]"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 768px) 48vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                {tour.badge ? (
                  <span className="absolute left-4 top-4 rounded-full bg-white/88 px-3 py-1 text-xs font-semibold text-[var(--color-ink)]">
                    {tour.badge}
                  </span>
                ) : null}
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-3xl leading-tight text-[var(--color-ink)]">{tour.name}</h3>
                  <p className="text-sm font-semibold text-[var(--color-red)]">{tour.priceLabel}</p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-ink)]/72">{tour.description}</p>
                <div className="flex items-center gap-4 text-xs text-[var(--color-ink)]/62">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={13} />
                    {tour.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={13} />
                    {tour.type}
                  </span>
                </div>
                <Link
                  href="/tours"
                  className="inline-flex rounded-full border border-[var(--color-ink)]/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-ink)]/78 transition-colors duration-300 hover:border-[var(--color-red)]/32 hover:text-[var(--color-ink)]"
                >
                  Reservar ahora
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
