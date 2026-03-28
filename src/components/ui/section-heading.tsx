type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <header className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-navy)]/70">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-[var(--color-ink)]/72 sm:text-lg">
        {description}
      </p>
    </header>
  );
}
