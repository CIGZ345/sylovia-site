import Link from "next/link";
import { ToolPreview } from "@/components/ToolPreview";
import { Button, Check, Container, CtaBand, Eyebrow, SectionTitle } from "@/components/ui";

const pains = [
  {
    title: "Le planning des visites tient sur un tableur",
    text: "Chaque saison, il faut tout reprendre à la main pour savoir qui passer voir, quand, et avec qui.",
  },
  {
    title: "Les rappels clients passent à la trappe",
    text: "Un contrat qui arrive à échéance sans relance, c'est souvent un client qui part chez un concurrent.",
  },
  {
    title: "Les factures récurrentes se refont chaque mois",
    text: "Copier, adapter, envoyer, vérifier : des heures perdues pour des factures qui sont toujours les mêmes.",
  },
  {
    title: "Les impayés traînent",
    text: "Relancer prend du temps et n'est agréable pour personne. Alors on repousse, et la trésorerie trinque.",
  },
];

const automations = [
  {
    title: "Planning des contrats d'entretien",
    text: "Les visites se planifient toutes seules à partir de vos contrats, et chaque équipe voit sa semaine.",
  },
  {
    title: "Rappels clients automatiques",
    text: "Le client reçoit un rappel avant la visite, et une proposition de renouvellement avant l'échéance.",
  },
  {
    title: "Facturation récurrente",
    text: "Les factures des contrats partent à date fixe, sans ressaisie, avec le bon montant.",
  },
  {
    title: "Relances d'impayés",
    text: "Des relances polies et progressives partent d'elles-mêmes. Vous n'intervenez que si ça bloque.",
  },
];

const steps = [
  { n: "1", title: "Un échange de 30 minutes", text: "Vous m'expliquez comment vous travaillez aujourd'hui et ce qui vous prend du temps." },
  { n: "2", title: "Une première version", text: "Je construis une version de l'outil sur votre cas réel. Vous la voyez fonctionner avant de vous engager." },
  { n: "3", title: "Un devis clair", text: "Un prix fixe, un périmètre écrit noir sur blanc. Pas de surprise en cours de route." },
  { n: "4", title: "Mise en place et suivi", text: "J'installe l'outil, je forme votre équipe et je reste disponible pour l'ajuster." },
];

const faq = [
  {
    q: "Je ne suis pas à l'aise avec l'informatique. C'est pour moi ?",
    a: "Oui. L'outil est construit pour vous et votre équipe, avec vos mots et vos habitudes. Je vous forme, et s'il faut plus de trois clics pour faire quelque chose, c'est que je l'ai mal conçu.",
  },
  {
    q: "Combien ça coûte ?",
    a: "La plupart des projets se situent entre 1 000 et 5 000 €, à prix fixe. Vous avez le montant exact dans le devis, après avoir vu une première version de l'outil.",
  },
  {
    q: "Je dois changer tous mes logiciels ?",
    a: "Non. Quand c'est possible, l'outil se branche sur ce que vous utilisez déjà : votre messagerie, votre agenda, vos tableurs. Le but est de vous simplifier la vie, pas de tout chambouler.",
  },
  {
    q: "Et si l'outil ne me convient pas ?",
    a: "Vous voyez la première version avant de signer quoi que ce soit. Si elle ne vous fait pas gagner de temps, on s'arrête là.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid min-w-0 grid-cols-1 gap-14 py-16 [&>*]:min-w-0 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-24">
          <div>
            <Eyebrow>Pour les paysagistes et les chauffagistes</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]">
              Vos contrats d&apos;entretien se gèrent tout seuls. Vous, vous restez sur le terrain.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Je crée des outils sur mesure qui s&apos;occupent du planning, des rappels clients, des relances et de la
              facturation récurrente. L&apos;objectif : 10 heures d&apos;administratif en moins chaque semaine.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Réserver un échange de 30 min</Button>
              <Button href="/services" variant="secondary">
                Voir ce que j&apos;automatise
              </Button>
            </div>
            <ul className="mt-10 grid gap-3 text-[15px] text-ink sm:grid-cols-3">
              {["7 ans dans le bâtiment", "Prix fixe, de 1 000 à 5 000 €", "Un seul interlocuteur"].map((t) => (
                <li key={t} className="flex gap-2">
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <ToolPreview />
        </Container>
      </section>

      {/* Pains */}
      <section className="border-y border-line bg-white py-16 sm:py-20">
        <Container>
          <SectionTitle
            eyebrow="Le constat"
            title="Ce qui vous prend vos soirées"
            intro="Quand l'entreprise grandit, les contrats d'entretien se multiplient, et l'administratif avec. Ça vous parle ?"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {pains.map((p) => (
              <div key={p.title} className="rounded-xl border border-line bg-paper p-6">
                <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Automations */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Ce que j'automatise"
              title="Les tâches répétitives, pas votre métier"
              intro="Chaque outil est construit autour de votre façon de travailler, pas d'un logiciel standard à qui il faut tout expliquer."
            />
            <Link href="/services" className="flex-none font-semibold text-forest hover:text-forest-dark">
              Tout voir →
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {automations.map((a, i) => (
              <div key={a.title} className="rounded-xl border border-line bg-white p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-forest-soft font-display font-bold text-forest">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Steps */}
      <section className="border-y border-line bg-sand/60 py-16 sm:py-20">
        <Container>
          <SectionTitle
            eyebrow="Comment ça se passe"
            title="Vous voyez l'outil avant de vous engager"
            intro="Pas de cahier des charges de 40 pages. On part de votre quotidien, et vous jugez sur pièce."
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="font-display text-4xl font-extrabold text-forest/25">{s.n}</span>
                <h3 className="mt-2 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Why me */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <SectionTitle
            eyebrow="Pourquoi Sylovia"
            title="Quelqu'un qui connaît le terrain"
            intro="J'ai passé 7 ans dans le bâtiment avant de créer des logiciels. Je sais ce qu'est une journée de chantier, et pourquoi l'administratif finit toujours le soir."
          />
          <ul className="space-y-5">
            {[
              ["Vous parlez à la personne qui construit", "Pas de commercial, pas d'intermédiaire. Du premier échange au suivi, c'est moi."],
              ["Un prix fixe et un périmètre clair", "Ce qui est dans le devis est livré. Ce qui n'y est pas, je vous le dis avant."],
              ["L'outil vous appartient", "Pas d'abonnement imposé à un logiciel dont vous n'utilisez que 10 %."],
              ["Je reste après la livraison", "Une question, un ajustement : vous savez qui appeler."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3 rounded-xl border border-line bg-white p-5">
                <Check />
                <div>
                  <p className="font-semibold text-ink">{t}</p>
                  <p className="mt-1 leading-relaxed text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <Container className="max-w-3xl">
          <SectionTitle eyebrow="Questions fréquentes" title="Ce qu'on me demande souvent" />
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink">
                  {f.q}
                  <span className="flex-none text-2xl leading-none text-forest transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
