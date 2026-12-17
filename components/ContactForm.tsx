"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"nom" | "email" | "message", string>>;

const field =
  "mt-2 w-full rounded-lg border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-forest focus:ring-2 focus:ring-forest/20";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const next: Errors = {};
    const nom = String(data.get("nom") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!nom) next.nom = "Indiquez votre nom.";
    if (!email) next.email = "Indiquez votre email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Cet email ne semble pas valide.";
    if (!message) next.message = "Dites-m'en un peu plus sur votre besoin.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch(site.formspree, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-forest/30 bg-forest-soft p-8" role="status">
        <h2 className="text-2xl font-bold text-forest">Merci, votre message est bien parti.</h2>
        <p className="mt-3 leading-relaxed text-ink/80">
          Je vous réponds sous 24 h en semaine pour convenir d&apos;un créneau de 30 minutes.
        </p>
      </div>
    );
  }

  const border = (k: keyof Errors) => (errors[k] ? "border-red-400" : "border-line");

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-line bg-white p-6 sm:p-8">
      <input type="hidden" name="_subject" value="Nouvelle demande depuis le site Sylovia" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className="text-sm font-semibold text-ink">
            Nom <span className="text-ochre">*</span>
          </label>
          <input id="nom" name="nom" type="text" autoComplete="name" className={`${field} ${border("nom")}`} aria-invalid={!!errors.nom} />
          {errors.nom && <p className="mt-1.5 text-sm text-red-600">{errors.nom}</p>}
        </div>
        <div>
          <label htmlFor="entreprise" className="text-sm font-semibold text-ink">
            Entreprise
          </label>
          <input id="entreprise" name="entreprise" type="text" autoComplete="organization" className={`${field} border-line`} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Email <span className="text-ochre">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={`${field} ${border("email")}`}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="telephone" className="text-sm font-semibold text-ink">
            Téléphone
          </label>
          <input id="telephone" name="telephone" type="tel" autoComplete="tel" className={`${field} border-line`} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="metier" className="text-sm font-semibold text-ink">
            Votre métier
          </label>
          <select id="metier" name="metier" defaultValue="" className={`${field} border-line`}>
            <option value="">Choisissez</option>
            <option>Paysagiste</option>
            <option>Chauffagiste ou climaticien</option>
            <option>Autre métier avec contrats d&apos;entretien</option>
          </select>
        </div>
        <div>
          <label htmlFor="type" className="text-sm font-semibold text-ink">
            Ce qui vous prend le plus de temps
          </label>
          <select id="type" name="type" defaultValue="" className={`${field} border-line`}>
            <option value="">Choisissez</option>
            <option>Planning des visites d&apos;entretien</option>
            <option>Rappels et renouvellements clients</option>
            <option>Facturation récurrente</option>
            <option>Relances d&apos;impayés</option>
            <option>Comptes rendus d&apos;intervention</option>
            <option>Autre</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="text-sm font-semibold text-ink">
          Budget envisagé
        </label>
        <select id="budget" name="budget" defaultValue="" className={`${field} border-line`}>
          <option value="">Choisissez</option>
          <option>Moins de 1 500 €</option>
          <option>1 500 à 3 000 €</option>
          <option>3 000 à 5 000 €</option>
          <option>Plus de 5 000 €</option>
          <option>Je ne sais pas encore</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Comment gérez-vous vos contrats aujourd&apos;hui ? <span className="text-ochre">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Par exemple : 120 contrats d'entretien suivis sur Excel, rappels faits à la main..."
          className={`${field} ${border("message")}`}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1.5 text-sm text-red-600">{errors.message}</p>}
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700" role="alert">
          L&apos;envoi n&apos;a pas fonctionné. Réessayez, ou écrivez-moi directement à {site.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-forest px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-forest-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
      <p className="text-sm text-muted">Vos informations servent uniquement à vous répondre.</p>
    </form>
  );
}
