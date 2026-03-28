import Image from "next/image";
import { ArrowUpRight, CirclePlay } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 sm:pt-40">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_10%,rgba(244,162,97,0.24),transparent_45%),radial-gradient(circle_at_80%_40%,rgba(230,57,70,0.15),transparent_38%),linear-gradient(165deg,#f6efe4_0%,#f9f4eb_47%,#fffdf9_100%)]" />
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black_62%,transparent_100%)]">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=80"
          alt="Grupo brindando en una calle de Barcelona"
          className="h-full w-full object-cover"
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal className="rounded-[2rem] border border-white/60 bg-white/55 p-8 shadow-[0_35px_60px_-45px_rgba(29,53,87,0.7)] backdrop-blur-md sm:p-12" y="lg">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-navy)]/70">Experiencia Gastronómica Barcelona</p>
          <h1 className="mt-6 max-w-xl font-display text-5xl leading-[1.02] text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
            Come, brinda y explora Barcelona como un local
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[var(--color-ink)]/75 sm:text-lg">
            Únete a un tour de tapas 5 estrellas entre rincones auténticos, historias de barrio y mesas llenas
            de sabor mediterráneo.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <ButtonLink href="/tours" label="Reservar Tour" />
            <a
              href="#opiniones"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink)]/78 transition-colors hover:text-[var(--color-ink)]"
            >
              Ver reseñas
              <ArrowUpRight size={15} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative rounded-[2rem] border border-white/70 bg-white/50 p-6 shadow-[0_35px_60px_-50px_rgba(29,53,87,0.7)] backdrop-blur-lg sm:p-8">
          <div className="relative h-[420px] w-full">
            <Image
              src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80"
              alt="Mesa con tapas y vino"
              className="rounded-[1.6rem] object-cover"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
          <div className="absolute bottom-10 left-10 right-10 rounded-2xl border border-white/45 bg-[linear-gradient(140deg,rgba(29,53,87,0.92),rgba(15,27,44,0.86))] p-5 text-white shadow-[0_22px_45px_-35px_rgba(15,27,44,1)]">
            <p className="text-sm uppercase tracking-[0.2em] text-white/65">Próxima salida</p>
            <p className="mt-1 text-xl font-semibold">Esta noche, 19:00 · Gótico & El Born</p>
            <p className="mt-2 text-sm text-white/80">Plazas limitadas para grupo reducido</p>
          </div>
          <button
            type="button"
            className="absolute right-10 top-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/70 text-[var(--color-navy)] backdrop-blur-sm transition-transform duration-300 hover:scale-[1.04]"
            aria-label="Ver video"
          >
            <CirclePlay size={18} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
