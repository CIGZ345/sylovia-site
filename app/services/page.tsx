import type { Metadata } from "next";
import { Check, Container, Cross, CtaBand, PageHeader, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ce que j'automatise",
  description:
    "Planning des contrats d'entretien, rappels clients, facturation récurrente, relances d'impayés et comptes rendus d'intervention : ce que Sylovia automatise pour les paysagistes et les chauffagistes.",
};

const services = [
  {
    id: "planning",
    title: "Planning des contrats d'entretien",
    intro: "Vos contrats deviennent un planning qui se remplit tout seul, saison après saison.",
    before: [
      "Un tableur à reprendre à chaque saison",
      "Des visites oubliées ou faites en retard",
      "Le planning est dans la tête du patron",
    ],
    after: [
      "Les visites se créent automatiquement selon chaque contrat",
      "Chaque équipe voit sa semaine sur son téléphone",
      "Vous savez en un coup d'œil ce qui est fait et ce qui reste",
    ],
  },
  {
    id: "rappels",
    title: "Rappels et renouvellements clients",
    intro: "Le bon message part au bon moment, sans que personne n'ait à y penser.",
    before: [
      "Des clients absents le jour de la visite",
      "Des contrats qui expirent sans que personne ne relance",
      "Des appels à passer un par un",
    ],
    after: [
      "Un rappel par SMS ou email quelques jours avant la visite",
      "Une proposition de renouvellement avant l'échéance du contrat",
      "Le client confirme ou décale en un clic",
    ],
  },
  {
    id: "facturation",
    title: "Facturation récurrente et relances",
    intro: "Les factures des contrats partent seules, et les impayés sont relancés poliment.",
    before: [
      "Des factures refaites à la main chaque mois ou chaque trimestre",
      "Des oublis qui coûtent de l'argent",
      "Des relances repoussées parce que personne n'a le temps",
    ],
    after: [
      "Les factures sont générées et envoyées à date fixe",
      "Des relances progressives partent automatiquement",
      "Un tableau simple des sommes à encaisser",
    ],
  },
  {
    id: "terrain",
    title: "Comptes rendus d'intervention",
    intro: "L'IA transforme quelques notes ou un message vocal en compte rendu propre.",
    before: [
      "Des comptes rendus rédigés le soir, quand ils le sont",
      "Des infos de chantier perdues entre le terrain et le bureau",
      "Des clients qui ne savent pas ce qui a été fait",
    ],
    after: [
      "Le technicien dicte deux phrases en partant du site",
      "Un compte rendu clair est rangé dans la fiche client",
      "Le client le reçoit automatiquement s'il le souhaite",
    ],
  },
];

const trades = [
  {
    title: "Paysagistes",
    items: [
      "Contrats d'entretien d'espaces verts pour particuliers, copropriétés et entreprises",
      "Planning des tontes, tailles et passages saisonniers",
      "Facturation mensuelle ou trimestrielle des contrats",
    ],
  },
  {
    title: "Chauffagistes et climaticiens",
    items: [
      "Entretiens annuels obligatoires de chaudières et pompes à chaleur",
      "Rappels clients et prise de rendez-vous avant la saison de chauffe",
      "Suivi des contrats de maintenance et des attestations d'entretien",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ce que j'automatise"
        title="Moins de paperasse autour de vos contrats d'entretien"
        intro="Je ne vends pas un logiciel tout fait. Je construis l'outil qui correspond à votre façon de travailler, en commençant par ce qui vous fait perdre le plus de temps."
      />

      <section className="py-16 sm:py-20">
        <Container className="space-y-8">
          {services.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 sm:p-10">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">{s.title}</h2>
              <p className="mt-3 max-w-2xl text-lg text-muted">{s.intro}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl bg-paper p-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted">Aujourd&apos;hui</p>
                  <ul className="mt-4 space-y-3">
                    {s.before.map((b) => (
                      <li key={b} className="flex gap-3 text-ink/80">
                        <Cross />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-forest-soft p-6">
                  <p className="text-sm font-semibold uppercase tracking-wider text-forest">Avec votre outil</p>
                  <ul className="mt-4 space-y-3">
                    {s.after.map((a) => (
                      <li key={a} className="flex gap-3 text-ink">
                        <Check />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-sand/60 py-16 sm:py-20">
        <Container>
          <SectionTitle
            eyebrow="Par métier"
            title="Pensé pour votre activité"
            intro="Les contrats d'entretien ne se gèrent pas de la même façon chez un paysagiste et chez un chauffagiste. L'outil s'adapte au vôtre."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {trades.map((t) => (
              <div key={t.title} className="rounded-xl border border-line bg-white p-6 sm:p-8">
                <h3 className="text-xl font-bold text-ink">{t.title}</h3>
                <ul className="mt-5 space-y-3">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-3 text-muted">
                      <Check />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-muted">
            Vous êtes dans un autre métier avec des contrats récurrents (nettoyage, piscines, maintenance) ? Parlons-en
            aussi.
          </p>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
