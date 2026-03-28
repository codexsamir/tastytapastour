import { Star, Wine, UserRoundCheck, UsersRound } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";

const badges = [
  {
    icon: Star,
    title: "Experiencia 5 Estrellas",
    copy: "Cientos de viajeros felices nos recomiendan.",
  },
  {
    icon: Wine,
    title: "Comida y Bebidas Incluidas",
    copy: "Un recorrido gastronómico completo y sin extras ocultos.",
  },
  {
    icon: UserRoundCheck,
    title: "Guía Local Experto",
    copy: "Historias auténticas contadas desde dentro del barrio.",
  },
  {
    icon: UsersRound,
    title: "Grupo Reducido",
    copy: "Ambiente social, cercano y realmente personal.",
  },
];

export function TrustBadges() {
  return (
    <section className="px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 xl:grid-cols-4">
        {badges.map((badge, index) => (
          <Reveal
            key={badge.title}
            delay={index * 80}
            className="group rounded-[1.6rem] border border-[var(--color-ink)]/10 bg-white/80 p-6 shadow-[0_22px_45px_-42px_rgba(29,53,87,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-red)]/30"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-neutral)] text-[var(--color-navy)] transition-colors duration-300 group-hover:bg-[var(--color-red)] group-hover:text-white">
              <badge.icon size={18} />
            </span>
            <h3 className="mt-4 font-display text-2xl text-[var(--color-ink)]">{badge.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)]/70">{badge.copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
