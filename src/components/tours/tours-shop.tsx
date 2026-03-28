"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCheck, Clock3, Filter, SlidersHorizontal } from "lucide-react";

import { tours } from "@/lib/data";
import type { Tour, TourTime, TourTypeFilter } from "@/lib/types";

type SortBy = "Popularidad" | "Precio" | "Duración";
type PriceRange = "Todos" | "Hasta 120" | "121 a 170" | "A consultar";

function normalizeDuration(duration: string) {
  if (duration.includes("3")) return 180;
  if (duration.includes("Flexible")) return 240;
  return 200;
}

function matchPriceRange(tour: Tour, range: PriceRange) {
  if (range === "Todos") return true;
  if (range === "A consultar") return tour.priceValue === null;
  if (range === "Hasta 120") return tour.priceValue !== null && tour.priceValue <= 120;
  return tour.priceValue !== null && tour.priceValue >= 121 && tour.priceValue <= 170;
}

export function ToursShop() {
  const [types, setTypes] = useState<TourTypeFilter[]>([]);
  const [times, setTimes] = useState<TourTime[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRange>("Todos");
  const [sortBy, setSortBy] = useState<SortBy>("Popularidad");

  const filteredTours = useMemo(() => {
    const result = tours.filter((tour) => {
      const typeMatch = types.length === 0 || types.includes(tour.type);
      const timeMatch = times.length === 0 || times.includes(tour.time);
      const priceMatch = matchPriceRange(tour, priceRange);
      return typeMatch && timeMatch && priceMatch;
    });

    if (sortBy === "Popularidad") {
      return result.sort((a, b) => b.popularScore - a.popularScore);
    }

    if (sortBy === "Duración") {
      return result.sort((a, b) => normalizeDuration(a.duration) - normalizeDuration(b.duration));
    }

    return result.sort((a, b) => {
      if (a.priceValue === null) return 1;
      if (b.priceValue === null) return -1;
      return a.priceValue - b.priceValue;
    });
  }, [priceRange, sortBy, times, types]);

  function toggleType(value: TourTypeFilter) {
    setTypes((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  }

  function toggleTime(value: TourTime) {
    setTimes((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  }

  return (
    <section className="px-4 pb-16 pt-34 sm:px-6 sm:pt-38">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-[2rem] border border-[var(--color-ink)]/10 bg-white/78 p-8 shadow-[0_30px_50px_-45px_rgba(29,53,87,0.95)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-navy)]/70">Tours Barcelona</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight text-[var(--color-ink)] sm:text-6xl">
            Reserva la experiencia que mejor encaja contigo
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-ink)]/72 sm:text-base">
            Filtra por tipo de tour, horario y precio. Reserva en pocos pasos con pago seguro y confirmación
            inmediata.
          </p>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[290px_1fr]">
          <aside className="h-fit space-y-6 rounded-[1.7rem] border border-[var(--color-ink)]/10 bg-white/80 p-6 shadow-[0_20px_40px_-40px_rgba(29,53,87,0.9)] lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)]/75">
                <Filter size={14} />
                Filtros
              </p>
              <button
                type="button"
                onClick={() => {
                  setTypes([]);
                  setTimes([]);
                  setPriceRange("Todos");
                }}
                className="text-xs text-[var(--color-ink)]/58 transition-colors hover:text-[var(--color-ink)]"
              >
                Limpiar
              </button>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)]/55">Tipo</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["Grupo", "Privado", "Corporativo"] as TourTypeFilter[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleType(type)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      types.includes(type)
                        ? "border-[var(--color-red)]/35 bg-[var(--color-red)]/10 text-[var(--color-ink)]"
                        : "border-[var(--color-ink)]/10 text-[var(--color-ink)]/70 hover:border-[var(--color-ink)]/25"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)]/55">Horario</h2>
              <div className="mt-3 flex gap-2">
                {(["Almuerzo", "Cena"] as TourTime[]).map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => toggleTime(time)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      times.includes(time)
                        ? "border-[var(--color-red)]/35 bg-[var(--color-red)]/10 text-[var(--color-ink)]"
                        : "border-[var(--color-ink)]/10 text-[var(--color-ink)]/70 hover:border-[var(--color-ink)]/25"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-ink)]/55">Precio</h2>
              <div className="mt-3 space-y-2">
                {(["Todos", "Hasta 120", "121 a 170", "A consultar"] as PriceRange[]).map((range) => (
                  <label key={range} className="flex cursor-pointer items-center gap-2 text-sm text-[var(--color-ink)]/75">
                    <input
                      type="radio"
                      checked={priceRange === range}
                      onChange={() => setPriceRange(range)}
                      className="h-4 w-4 accent-[var(--color-red)]"
                      name="price-range"
                    />
                    {range === "Hasta 120"
                      ? "Hasta €120"
                      : range === "121 a 170"
                        ? "€121 a €170"
                        : range}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-[1.2rem] border border-[var(--color-ink)]/10 bg-white/70 px-4 py-3">
              <p className="text-sm text-[var(--color-ink)]/68">{filteredTours.length} tours disponibles</p>
              <label className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[var(--color-ink)]/55">
                <SlidersHorizontal size={14} />
                Ordenar
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortBy)}
                  className="rounded-full border border-[var(--color-ink)]/15 bg-white px-3 py-1 text-xs text-[var(--color-ink)] outline-none"
                >
                  <option>Popularidad</option>
                  <option>Precio</option>
                  <option>Duración</option>
                </select>
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {filteredTours.map((tour) => (
                <article
                  key={tour.id}
                  className="group overflow-hidden rounded-[1.7rem] border border-[var(--color-ink)]/10 bg-white shadow-[0_25px_45px_-42px_rgba(29,53,87,0.95)] transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={tour.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fill
                      sizes="(min-width: 1024px) 34vw, (min-width: 768px) 48vw, 100vw"
                    />
                    {tour.badge ? (
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[var(--color-ink)]">
                        {tour.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="space-y-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-3xl leading-tight text-[var(--color-ink)]">{tour.name}</h3>
                      <p className="text-sm font-semibold text-[var(--color-red)]">{tour.priceLabel}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]/70">{tour.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tour.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[var(--color-ink)]/10 bg-[var(--color-cream)] px-3 py-1 text-xs text-[var(--color-ink)]/72"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink)]/60">
                        <Clock3 size={13} />
                        {tour.duration}
                      </span>
                      <Link
                        href="#reserva"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-red)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#d5303f]"
                      >
                        Reservar
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <section id="reserva" className="mt-10 rounded-[2rem] border border-[var(--color-ink)]/10 bg-white/84 p-8 shadow-[0_28px_50px_-45px_rgba(29,53,87,0.95)] sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-navy)]/68">Flujo de reserva</p>
          <h2 className="mt-3 font-display text-4xl text-[var(--color-ink)] sm:text-5xl">Finaliza tu reserva en menos de 2 minutos</h2>
          <form className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4" action="#" method="post">
            <label className="text-sm text-[var(--color-ink)]/72">
              Fecha
              <input
                type="date"
                required
                className="mt-2 w-full rounded-2xl border border-[var(--color-ink)]/12 bg-[var(--color-cream)] px-3 py-2.5 outline-none focus:border-[var(--color-red)]/35"
              />
            </label>
            <label className="text-sm text-[var(--color-ink)]/72">
              Tamaño de grupo
              <select className="mt-2 w-full rounded-2xl border border-[var(--color-ink)]/12 bg-[var(--color-cream)] px-3 py-2.5 outline-none focus:border-[var(--color-red)]/35">
                <option>2 personas</option>
                <option>3-4 personas</option>
                <option>5-8 personas</option>
                <option>9+ personas</option>
              </select>
            </label>
            <label className="text-sm text-[var(--color-ink)]/72">
              Preferencias alimentarias
              <select className="mt-2 w-full rounded-2xl border border-[var(--color-ink)]/12 bg-[var(--color-cream)] px-3 py-2.5 outline-none focus:border-[var(--color-red)]/35">
                <option>Sin preferencias</option>
                <option>Vegetariano</option>
                <option>Sin gluten</option>
                <option>Otro (indicar luego)</option>
              </select>
            </label>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-2xl bg-[var(--color-red)] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d5303f]"
              >
                Continuar a pago seguro
              </button>
            </div>
          </form>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-[var(--color-ink)]/58">
            <CheckCheck size={14} />
            Checkout preparado para Stripe (tarjeta, Apple Pay y Google Pay).
          </p>
        </section>
      </div>
    </section>
  );
}
