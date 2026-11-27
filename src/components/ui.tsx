import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import type { ReactNode } from "react";

export const buttonClass = `inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-primary
  px-6 py-3 text-sm font-semibold text-primary-foreground transition duration-150
  hover:opacity-90 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60`;
export const outlineButtonClass = `inline-flex min-h-12 items-center justify-center gap-2 rounded-control border border-border
  bg-card px-6 py-3 text-sm font-semibold text-foreground transition duration-150
  hover:bg-muted active:scale-[0.98]`;
export const inputClass = `min-h-12 w-full rounded-control border border-border bg-background px-4 py-3 text-base
  text-foreground transition duration-150 placeholder:text-muted-foreground/70
  focus:border-primary aria-invalid:border-destructive`;

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="#home"
      aria-label="Orbit home"
      className={`inline-flex min-h-11 items-center gap-2 text-2xl font-bold tracking-tight ${inverse ? "text-on-ink" : "text-foreground"}`}
    >
      <Orbit className="size-8 text-primary" strokeWidth={2} aria-hidden />
      orbit<span className="text-primary">.</span>
    </Link>
  );
}
export function CtaLink({
  href = "#contact",
  children,
  secondary = false,
}: {
  href?: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={secondary ? outlineButtonClass : buttonClass}>
      {children}
      <ArrowUpRight className="size-4" aria-hidden />
    </Link>
  );
}
export function SectionHeading({
  label,
  title,
  children,
  centered = true,
}: {
  label: string;
  title: string;
  children?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-4 text-xs font-semibold tracking-widest text-primary uppercase">{label}</p>
      <h2 className="text-balance font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-pretty leading-7 text-muted-foreground">{children}</p>}
    </div>
  );
}
