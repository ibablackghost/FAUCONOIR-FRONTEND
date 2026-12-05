"use client";

import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useCart } from "@/components/cart/CartProvider";

const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/#heritage", label: "Héritage" },
  { href: "/boutique", label: "Collection" },
];

export function Header() {
  const { cart, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart?.items_count ?? 0;

  return (
    <div className="sticky top-0 z-50 w-full">
      <header className="relative flex h-16 items-center border-b border-line bg-white px-3 text-ink sm:h-20 sm:px-6 lg:hidden">
        <div className="flex w-[88px] shrink-0 items-center justify-start">
          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <BrandLogo
            variant="dark"
            priority
            className="shrink-0 [&_img]:h-9 [&_img]:object-center sm:[&_img]:h-11"
          />
        </div>

        <div className="flex w-[88px] shrink-0 items-center justify-end">
          <Link
            href="/boutique#boutique-search"
            aria-label="Rechercher"
            className="flex h-10 w-8 items-center justify-center"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/compte"
            aria-label="Compte"
            className="flex h-10 w-8 items-center justify-center"
          >
            <User className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            aria-label="Panier"
            onClick={() => setOpen(true)}
            className="relative flex h-10 w-8 items-center justify-center"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {count > 0 ? (
              <span className="absolute top-1 right-0 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-ink px-0.5 text-[8px] leading-none font-semibold text-white">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </header>

      <header className="hidden h-20 grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-line bg-white px-6 text-ink lg:grid">
        <div className="flex h-full items-center justify-start">
          <BrandLogo variant="dark" priority className="shrink-0" />
        </div>

        <nav className="flex h-full items-center justify-center gap-8">
          {NAV.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex h-full items-center text-[11px] leading-none font-medium tracking-[0.16em] text-ink/80 uppercase transition hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex h-full items-center justify-end gap-2">
          <Link
            href="/boutique#boutique-search"
            aria-label="Rechercher"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/compte"
            aria-label="Compte"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <User className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <button
            type="button"
            aria-label="Panier"
            onClick={() => setOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            {count > 0 ? (
              <span className="absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] leading-none font-semibold text-white">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div className="border-b border-line bg-white px-4 py-2 lg:hidden">
          {NAV.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center border-b border-line py-3.5 text-[11px] leading-none font-medium tracking-[0.16em] uppercase last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/compte"
            onClick={() => setMenuOpen(false)}
            className="flex items-center py-3.5 text-[11px] leading-none font-medium tracking-[0.16em] uppercase"
          >
            Compte
          </Link>
        </div>
      ) : null}
    </div>
  );
}
