import { SendHorizonal } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

export function NewsletterSection() {
  return (
    <section className="px-4 py-8 sm:px-6">
      <Reveal className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--color-ink)]/10 bg-white/80 p-8 shadow-[0_26px_45px_-40px_rgba(29,53,87,0.9)] sm:p-10">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-navy)]/65">Retención</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
              Recibe tips gastronómicos secretos de Barcelona
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink)]/72 sm:text-base">
              Descubre bares escondidos, recomendaciones de temporada y ofertas privadas para próximas visitas.
            </p>
          </div>

          <form className="flex flex-col gap-3 sm:flex-row" action="#" method="post">
            <label htmlFor="email" className="sr-only">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="Tu correo electrónico"
              className="w-full rounded-full border border-[var(--color-ink)]/15 bg-[var(--color-cream)] px-5 py-3 text-sm text-[var(--color-ink)] outline-none transition-colors duration-300 placeholder:text-[var(--color-ink)]/45 focus:border-[var(--color-red)]/45"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-red)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d5303f]"
            >
              Suscribirme
              <SendHorizonal size={15} />
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
