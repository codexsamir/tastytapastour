import Image from "next/image";
import { MapPinned, UtensilsCrossed, Landmark, Handshake } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const items = [
  {
    icon: MapPinned,
    title: "Rincones Locales Ocultos",
    copy: "Entramos en bares auténticos lejos de rutas masificadas.",
  },
  {
    icon: UtensilsCrossed,
    title: "10+ Degustaciones",
    copy: "Una selección curada de clásicos y joyas de temporada.",
  },
  {
    icon: Landmark,
    title: "Historia y Cultura",
    copy: "Cada parada conecta gastronomía con memoria del barrio.",
  },
  {
    icon: Handshake,
    title: "Conecta con Viajeros",
    copy: "Mesa compartida, conversación fácil y ambiente social.",
  },
];

export function StoryBento() {
  return (
    <section id="experiencias" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Exploración"
            title="No es una visita guiada. Es una noche que te llevas contigo."
            description="Diseñamos cada tramo del recorrido para que entiendas Barcelona con el paladar y la vivas con calma, conversación y detalle."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-2">
            {items.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 85}
                className="rounded-[1.7rem] border border-[var(--color-ink)]/10 bg-white/85 p-7 shadow-[0_30px_55px_-48px_rgba(29,53,87,0.95)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-neutral)] text-[var(--color-navy)]">
                  <item.icon size={18} />
                </span>
                <h3 className="mt-5 font-display text-3xl leading-tight text-[var(--color-ink)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)]/72">{item.copy}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240} className="relative overflow-hidden rounded-[2rem] border border-[var(--color-ink)]/10">
            <Image
              src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=900&q=80"
              alt="Mesa llena de tapas"
              className="h-full min-h-[480px] w-full object-cover"
              width={900}
              height={1200}
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
            <div className="absolute inset-x-5 bottom-5 rounded-[1.35rem] border border-white/40 bg-white/80 p-5 backdrop-blur-md">
              <p className="font-display text-2xl text-[var(--color-ink)]">“Esto no es solo un tour”</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/70">
                Es una experiencia social alrededor de la comida que recordarás mucho después de volver a casa.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
