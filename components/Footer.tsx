import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand/60">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
            Des outils sur mesure pour les paysagistes et les chauffagistes qui veulent passer moins de temps sur
            l&apos;administratif de leurs contrats d&apos;entretien.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Navigation</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted hover:text-forest">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Contact</p>
          <ul className="mt-3 space-y-2 text-[15px]">
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-muted hover:text-forest">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsappLink} className="text-muted hover:text-forest">
                WhatsApp : {site.whatsappDisplay}
              </a>
            </li>
            <li className="text-muted">Partout en France, à distance et sur place</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-sm text-muted sm:px-8">
          © {new Date().getFullYear()} Sylovia
        </p>
      </div>
    </footer>
  );
}
