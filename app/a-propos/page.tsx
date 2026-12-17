import type { Metadata } from "next";
import { Check, Container, CtaBand, PageHeader, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Sylovia, c'est un interlocuteur unique qui a passé 7 ans dans le bâtiment et qui crée des outils sur mesure pour les entreprises de services.",
};

const values = [
  {
    title: "Clarté",
    text: "Un prix fixe, un périmètre écrit, des délais annoncés. Si quelque chose ne vaut pas la peine d'être automatisé, je vous le dis.",
  },
  {
    title: "Simplicité",
    text: "Un bon outil se comprend sans manuel. Je construis pour les personnes qui s'en servent tous les jours, pas pour une démonstration.",
  },
  {
    title: "Proximité",
    text: "Vous échangez directement avec la personne qui conçoit et construit, du premier appel au suivi.",
  },
  {
    title: "Utilité",
    text: "Un outil n'a de valeur que s'il vous fait gagner du temps. C'est le seul critère qui compte.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHeader
        eyebrow="À propos"
        title="Du bâtiment au logiciel"
        intro="Sylovia, ce n'est pas une agence avec des commerciaux et des chefs de projet. C'est un interlocuteur unique, qui connaît votre quotidien."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            <h2 className="text-3xl font-bold text-ink">Pourquoi j&apos;ai créé Sylovia</h2>
            <p>
              J&apos;ai passé 7 ans dans le bâtiment. J&apos;y ai vu des entreprises solides, avec de bons
              techniciens et des clients fidèles, perdre des heures chaque semaine sur des tâches qui n&apos;ont rien à
              voir avec leur métier : refaire le planning, rappeler les clients, préparer les factures, relancer les
              retards de paiement.
            </p>
            <p>
              Les logiciels du marché ne collent jamais tout à fait. Trop compliqués, trop chers pour ce qu&apos;on en
              fait, ou pensés pour une autre activité. Alors on bricole avec des tableurs, et l&apos;administratif finit
              le soir.
            </p>
            <p>
              Aujourd&apos;hui, je crée des outils sur mesure pour les paysagistes et les chauffagistes qui gèrent des
              contrats d&apos;entretien. Des outils simples, qui font le travail répétitif à votre place, pour que vous
              puissiez vous concentrer sur vos chantiers et vos clients.
            </p>
          </div>
          <div className="h-fit rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold text-ink">Mes engagements</h3>
            <ul className="mt-5 space-y-4">
              {[
                "Vous voyez une première version de l'outil avant de signer",
                "Un prix fixe, sans dépassement",
                "L'outil vous appartient",
                "Je reste disponible après la livraison",
                "Je réponds sous 24 h en semaine",
              ].map((e) => (
                <li key={e} className="flex gap-3 text-ink">
                  <Check />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-sand/60 py-16 sm:py-20">
        <Container>
          <SectionTitle eyebrow="Mes valeurs" title="Ce qui guide mon travail" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-line bg-white p-6">
                <h3 className="text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
