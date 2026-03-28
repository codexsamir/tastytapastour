import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
  className?: string;
};

export function ButtonLink({ href, label, variant = "primary", className = "" }: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300";

  const styles =
    variant === "primary"
      ? "bg-[var(--color-red)] text-white shadow-[0_14px_30px_-20px_rgba(230,57,70,0.95)] hover:-translate-y-0.5 hover:bg-[#d5303f]"
      : "border border-[var(--color-ink)]/15 bg-white/75 text-[var(--color-ink)] hover:border-[var(--color-ink)]/30 hover:bg-white";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {label}
    </Link>
  );
}
