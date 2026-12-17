import type { Metadata } from "next";
import { Check, Container, CtaBand, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Méthode",
  description:
    "Un échange de 30 minutes, une première version de l'outil sur votre cas réel, un devis à prix fixe, puis la mise en place et le suivi.",
};

const steps = [
  {
    n: "01",
    title: "Un échange de 30 minutes",
    text: "Par téléphone, en visio ou dans vos locaux. Vous me montrez comment vous gérez vos contrats aujourd'hui : le tableur, le carnet, les mails. Je pose des questions et je repère ce qui vous fait perdre le plus de temps.",
    gets: ["Une vision claire de ce qui peut être automatisé", "Ce qui ne vaut pas la peine de l'être", "Gratuit, sans engagement"],
  },
  {
    n: "02",
    title: "Une première version sur votre cas",
    text: "Je construis une première version de l'outil avec vos vrais types de contrats et votre organisation. Je vous la présente en rendez-vous : vous la voyez fonctionner, vous dites ce qui va et ce qui ne va pas.",
    gets: ["Un outil concret à essayer, pas une présentation", "Vos remarques prises en compte", "Aucune obligation de continuer"],
  },
  {
    n: "03",
    title: "Un devis clair, à prix fixe",
    text: "Si la première version vous convainc, je vous remets un devis avec le périmètre écrit noir sur blanc. La plupart des projets se situent entre 1 000 et 5 000 €.",
    gets: ["Un prix fixe, sans dépassement", "La liste précise de ce qui est livré", "Un délai annoncé à l'avance"],
  },
  {
    n: "04",
    title: "Mise en place et formation",
    text: "J'installe l'outil, je reprends vos données existantes et je forme les personnes qui vont s'en servir. On vérifie ensemble que tout tourne en conditions réelles.",
    gets: ["Reprise de vos contrats et clients", "Une formation adaptée à votre équipe", "Un guide simple pour s'y retrouver"],
  },
  {
    n: "05",
    title: "Suivi et ajustements",
    text: "Après la mise en route, je reste disponible. On fait le point sur le temps réellement gagné, et on ajuste ce qui doit l'être.",
    gets: ["Un point de suivi après quelques semaines", "Corrections rapides", "Des évolutions si votre activité change"],
  },
];

export default function MethodePage() {
  return (
    <>
      <PageHeader
        eyebrow="Méthode"
        title="Vous jugez sur pièce, avant de signer"
        intro="Cinq étapes simples, du premier échange au suivi. À chaque étape, vous savez où on en est et ce qui vient ensuite."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <ol className="relative space-y-6 sm:space-y-8">
            {steps.map((s) => (
              <li
                key={s.n}
                className="grid gap-6 rounded-2xl border border-line bg-white p-6 sm:p-10 md:grid-cols-[auto_1fr_1fr] md:gap-10"
              >
                <span className="font-display text-4xl font-extrabold text-forest/30">{s.n}</span>
                <div>
                  <h2 className="text-2xl font-bold text-ink">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </div>
                <div className="rounded-xl bg-paper p-5">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted">Ce que vous obtenez</p>
                  <ul className="mt-3 space-y-2">
                    {s.gets.map((g) => (
                      <li key={g} className="flex gap-2 text-ink">
                        <Check />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand title="On commence par un échange de 30 minutes ?" />
    </>
  );
}
