import { MapPin, UsersRound, Wine } from "lucide-react";

import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

const points = [
  { icon: Wine, text: "Comida local auténtica" },
  { icon: UsersRound, text: "Experiencia social cuidada" },
  { icon: MapPin, text: "Rincones ocultos de Barcelona" },
];

export function CtaBanner() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-[2.2rem] border border-[var(--color-ink)]/10 bg-[linear-gradient(135deg,var(--color-navy),#122844_60%,#1d3557)] p-10 text-white shadow-[0_35px_60px_-45px_rgba(13,24,40,1)] sm:p-14">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/65">Conversión</p>
        <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight">¿Listo para saborear Barcelona?</h2>
        <div className="mt-8 flex flex-wrap gap-5 text-sm text-white/82">
          {points.map((point) => (
            <div key={point.text} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
              <point.icon size={14} />
              {point.text}
            </div>
          ))}
        </div>
        <ButtonLink href="/tours" label="Reserva tu plaza" className="mt-8" />
      </Reveal>
    </section>
  );
}
