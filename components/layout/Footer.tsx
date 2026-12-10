import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";

const SOCIAL_LINKS = [
  {
    href: "https://www.tiktok.com/@fauconoir.officiel",
    label: "TikTok",
  },
  {
    href: "https://www.instagram.com/fauconoir.officiel",
    label: "Instagram",
  },
] as const;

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

        <div className="flex flex-col gap-5 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} FAUCONOIR. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/80 transition hover:border-white hover:text-white"
              >
                {social.label === "TikTok" ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.16 8.16 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-1-.07z" />
                  </svg>
                ) : (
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
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
