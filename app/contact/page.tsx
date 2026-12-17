import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Check, Container, PageHeader } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Réservez un échange de 30 minutes, gratuit et sans engagement, pour voir ce qui peut être automatisé dans votre entreprise.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Réservons 30 minutes pour parler de vos contrats"
        intro="Décrivez-moi en quelques lignes comment vous travaillez aujourd'hui. Je vous réponds sous 24 h en semaine pour fixer un créneau."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm />

          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">Me joindre directement</h2>
              <dl className="mt-5 space-y-4 text-[15px]">
                <div>
                  <dt className="font-semibold text-ink">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="break-all text-forest hover:underline">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">WhatsApp</dt>
                  <dd>
                    <a href={site.whatsappLink} className="text-forest hover:underline">
                      {site.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Zone</dt>
                  <dd className="text-muted">Partout en France, à distance et sur place</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-2xl bg-forest-soft p-6 sm:p-8">
              <h2 className="text-xl font-bold text-forest">Pendant l&apos;échange</h2>
              <ul className="mt-4 space-y-3 text-ink">
                {[
                  "Vous m'expliquez votre organisation actuelle",
                  "Je repère ce qui peut être automatisé",
                  "Vous repartez avec des pistes concrètes, même si on ne travaille pas ensemble",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
