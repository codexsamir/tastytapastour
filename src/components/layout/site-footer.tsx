import Link from "next/link";

const footerLinks = {
  Tours: ["Tours de almuerzo", "Tours de cena", "Tours privados", "Corporativo"],
  "Sobre Nosotros": ["Quiénes somos", "Reseñas", "Galería"],
  Soporte: ["Reservar", "Preguntas frecuentes", "Contacto"],
};

export function SiteFooter() {
  return (
    <footer className="relative mt-28 overflow-hidden rounded-t-[2.5rem] border-t border-[var(--color-ink)]/10 bg-[var(--color-navy)] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,162,97,0.22),transparent_45%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:px-10 md:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="font-display text-3xl leading-tight">Eat local. Drink local. Experience Barcelona.</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/72">
            Rutas gastronómicas íntimas en el corazón de Ciutat Vella, diseñadas para viajeros que quieren
            sabor real y conexión local.
          </p>
          <div className="mt-8 flex items-center gap-4 text-sm text-white/75">
            <Link href="#" className="hover:text-white">
              Instagram
            </Link>
            <Link href="#" className="hover:text-white">
              Facebook
            </Link>
            <Link href="#" className="hover:text-white">
              TripAdvisor
            </Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/55">{title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="transition-colors duration-300 hover:text-white">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="relative border-t border-white/10 px-6 py-6 text-center text-xs tracking-wide text-white/65 sm:px-10">
        © {new Date().getFullYear()} Tasty Tapas Tours Barcelona. Todos los derechos reservados.
      </div>
    </footer>
  );
}
