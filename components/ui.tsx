import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonProps = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "light" };

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";
  const styles = {
    primary: "bg-forest text-white hover:bg-forest-dark",
    secondary: "border border-line bg-white text-ink hover:border-forest hover:text-forest",
    light: "bg-white text-forest hover:bg-forest-soft",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ochre">{children}</p>;
}

export function SectionTitle({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-line bg-sand/60">
      <Container className="py-16 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-ink sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
      </Container>
    </section>
  );
}

export function Check({ className = "text-forest" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`mt-0.5 h-5 w-5 flex-none ${className}`} aria-hidden="true">
      <path
        d="M5 10.5l3.2 3L15 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cross() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none text-muted/70" aria-hidden="true">
      <path d="M6 6l8 8M14 6l-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CtaBand({
  title = "Combien d'heures perdez-vous chaque semaine en administratif ?",
  text = "Racontez-moi comment vous gérez vos contrats d'entretien aujourd'hui. En 30 minutes, je vous dis ce qui peut être automatisé, et ce qui ne vaut pas la peine.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl bg-forest px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{text}</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Button href="/contact" variant="light">
                Réserver un échange de 30 min
              </Button>
              <p className="text-sm text-white/70">Gratuit et sans engagement</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
