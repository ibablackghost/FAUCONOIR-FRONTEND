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
      <header className="grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-line bg-white px-4 text-ink sm:h-20 sm:px-6">
        <div className="flex h-full items-center justify-start gap-2">
          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
          <BrandLogo variant="dark" priority className="shrink-0" />
        </div>

        <nav className="hidden h-full items-center justify-center gap-8 lg:flex">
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

        <div className="flex h-full items-center justify-end gap-1 sm:gap-2">
          <Link
            href="/boutique"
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
