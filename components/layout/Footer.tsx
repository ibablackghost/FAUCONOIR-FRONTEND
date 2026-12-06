import { Mail } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

const COLUMNS = [
  {
    title: "Boutique",
    links: [
      { href: "/boutique", label: "Tous les articles" },
      { href: "/boutique", label: "Nouvelle collection" },
      { href: "/boutique", label: "Homme" },
      { href: "/panier", label: "Panier" },
    ],
  },
  {
    title: "Service client",
    links: [
      { href: "/compte", label: "Mon compte" },
      { href: "/checkout", label: "Précommander" },
      { href: "/panier", label: "Suivre une commande" },
      { href: "/compte", label: "Retours" },
    ],
  },
  {
    title: "FAUCONOIR",
    links: [
      { href: "/", label: "La marque" },
      { href: "/boutique", label: "Lookbook" },
      { href: "/compte", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-4 pt-14 pb-10 sm:px-8">
        <div className="grid items-start gap-12 border-b border-white/15 pb-12 lg:grid-cols-[1.1fr_1.9fr]">
          <div className="max-w-sm">
            <BrandLogo variant="light" className="opacity-95" />
            <p className="mt-5 text-sm leading-relaxed text-white/65">
              Une culture. Un héritage. Inspiré du faucon, forgé par
              l&apos;héritage des chasseurs Dozo — Sénégal, Mali, Côte
              d&apos;Ivoire.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="text-[11px] font-medium tracking-[0.18em] text-white/55 uppercase">
                  {column.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/85 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 border-b border-white/15 py-10 lg:grid-cols-[1.1fr_1.9fr] lg:items-end">
          <div>
            <label
              htmlFor="newsletter"
              className="text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase"
            >
              Newsletter
            </label>
            <p className="mt-2 text-sm text-white/50">
              Nouveautés et éditions limitées.
            </p>
          </div>
          <div className="flex w-full max-w-xl border border-white/25">
            <input
              id="newsletter"
              type="email"
              placeholder="Votre email"
              className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button
              type="button"
              className="shrink-0 bg-white px-6 text-[11px] font-medium tracking-[0.14em] text-ink uppercase transition hover:bg-white/90"
            >
              OK
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} FAUCONOIR. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@fauconoir.com"
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition hover:border-white hover:text-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition hover:border-white hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="0.8"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
