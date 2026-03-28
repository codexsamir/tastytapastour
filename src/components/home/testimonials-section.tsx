import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const loopedTestimonials = [...testimonials, ...testimonials];

export function TestimonialsSection() {
  return (
    <section id="opiniones" className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Confianza"
            title="Lo que más se repite en cada reseña: volverían mañana"
            description="Valoración media cercana al 5.0 gracias a una combinación simple: comida real, guía cercano y una noche que fluye sin fricciones."
            centered
          />
        </Reveal>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-[var(--color-ink)]/10 bg-white/70 py-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-cream)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-cream)] to-transparent" />

          <div className="marquee-track flex gap-4 px-4">
            {loopedTestimonials.map((testimonial, idx) => (
              <article
                key={`${testimonial.id}-${idx}`}
                className="min-h-44 w-[300px] flex-none rounded-[1.4rem] border border-[var(--color-ink)]/10 bg-white p-5 shadow-[0_26px_40px_-38px_rgba(29,53,87,0.9)]"
              >
                <p className="text-sm leading-relaxed text-[var(--color-ink)]/80">“{testimonial.quote}”</p>
                <p className="mt-5 font-display text-2xl text-[var(--color-ink)]">{testimonial.author}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-ink)]/58">
                  {testimonial.country} · {testimonial.service}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
