const rows = [
  { client: "Mme Laurent", task: "Entretien chaudière gaz", date: "Mar. 14 janv.", status: "Rappel envoyé", tone: "ok" },
  { client: "Résidence Les Tilleuls", task: "Taille des haies, lot 2", date: "Mer. 15 janv.", status: "Confirmé", tone: "ok" },
  { client: "M. Benali", task: "Contrat clim, visite annuelle", date: "Jeu. 16 janv.", status: "À relancer", tone: "warn" },
  { client: "SCI du Parc", task: "Facture mensuelle janvier", date: "Ven. 17 janv.", status: "Envoyée", tone: "ok" },
];

export function ToolPreview() {
  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(27,36,32,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Contrats d&apos;entretien</p>
            <p className="font-display text-base font-bold text-ink">Semaine du 13 janvier</p>
          </div>
          <span className="rounded-full bg-forest-soft px-3 py-1 text-xs font-semibold text-forest">
            Automatique
          </span>
        </div>
        <ul className="divide-y divide-line">
          {rows.map((r) => (
            <li key={r.client} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{r.client}</p>
                <p className="truncate text-sm text-muted">
                  {r.task} · {r.date}
                </p>
              </div>
              <span
                className={`flex-none rounded-full px-2.5 py-1 text-xs font-semibold ${
                  r.tone === "ok" ? "bg-forest-soft text-forest" : "bg-ochre-soft text-ochre"
                }`}
              >
                {r.status}
              </span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-3 border-t border-line text-center">
          {[
            ["38", "visites planifiées"],
            ["12", "rappels envoyés"],
            ["0", "facture oubliée"],
          ].map(([n, label]) => (
            <div key={label} className="px-2 py-4">
              <p className="font-display text-xl font-bold text-ink">{n}</p>
              <p className="text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">Exemple d&apos;outil, données fictives</p>
    </div>
  );
}
