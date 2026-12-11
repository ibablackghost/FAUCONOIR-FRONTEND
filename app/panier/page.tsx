"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { BrandLoader } from "@/components/brand/BrandLoader";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartQtyControls } from "@/components/cart/CartQtyControls";
import { useCart } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import {
  decodeHtmlEntities,
  formatWooPrice,
  variationLabel,
} from "@/lib/woocommerce/format";

export default function PanierPage() {
  const { cart, loading, updateItem, removeItem, error } = useCart();
  const items = cart?.items ?? [];

  return (
    <div className="min-h-screen bg-bg text-ink">
      <TopBar />
      <Header />
      <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8">
        <h1 className="text-2xl font-medium tracking-[0.12em] uppercase sm:text-3xl">
          Panier
        </h1>

        {error ? (
          <p className="mt-6 border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
            {error}
          </p>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_0.7fr]">
          <section className="space-y-6">
            {loading && !cart ? (
              <div className="flex justify-center py-20">
                <BrandLoader />
              </div>
            ) : items.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm text-muted">Votre panier est vide.</p>
                <Link href="/boutique" className="hb-btn mt-6 inline-flex">
                  Continuer vos achats
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const name = decodeHtmlEntities(item.name);
                const size = variationLabel(item);
                const image = item.images[0];
                const atMax =
                  item.quantity >= (item.quantity_limits?.maximum ?? 99);
                return (
                  <div
                    key={item.key}
                    className="flex gap-4 border-b border-line pb-6"
                  >
                    <div className="relative h-32 w-24 shrink-0 bg-bg-soft">
                      {image?.src ? (
                        <Image
                          src={image.src}
                          alt={name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium tracking-wide uppercase">
                        {name}
                      </p>
                      {size ? (
                        <p className="mt-1 text-[11px] tracking-[0.12em] text-muted uppercase">
                          Taille {size}
                        </p>
                      ) : null}
                      <p className="mt-2 text-sm text-muted">
                        {formatWooPrice(item.prices)}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <CartQtyControls
                          item={item}
                          disabled={loading}
                          onChange={(qty) => void updateItem(item.key, qty)}
                        />
                        <button
                          type="button"
                          onClick={() => void removeItem(item.key)}
                          className="text-muted hover:text-danger"
                          aria-label="Retirer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {atMax ? (
                        <p className="mt-2 text-[11px] text-muted">
                          Stock max atteint (
                          {item.quantity_limits?.maximum ?? item.quantity})
                        </p>
                      ) : null}
                    </div>
                  </div>
                );
              })
            )}
          </section>

          <aside className="h-fit border border-line p-6">
            <h2 className="text-sm font-medium tracking-[0.16em] uppercase">
              Récapitulatif
            </h2>
            <div className="mt-6 flex justify-between text-sm">
              <span className="text-muted">Total</span>
              <span className="font-medium">
                {cart ? formatWooPrice(cart.totals) : "—"}
              </span>
            </div>
            <Link
              href="/checkout"
              className={`hb-btn mt-6 w-full ${
                items.length ? "" : "pointer-events-none opacity-40"
              }`}
            >
              Précommander
            </Link>
          </aside>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
