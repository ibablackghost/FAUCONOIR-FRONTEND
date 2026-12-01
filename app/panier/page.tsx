"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { BrandLoader } from "@/components/brand/BrandLoader";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import {
  decodeHtmlEntities,
  formatWooPrice,
} from "@/lib/woocommerce/format";

export default function PanierPage() {
  const { cart, loading, updateItem, removeItem } = useCart();
  const items = cart?.items ?? [];

  return (
    <div className="min-h-screen bg-bg text-ink">
      <TopBar />
      <Header />
      <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8">
        <h1 className="text-2xl font-medium tracking-[0.12em] uppercase sm:text-3xl">
          Panier
        </h1>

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
                const image = item.images[0];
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
                      <p className="mt-2 text-sm text-muted">
                        {formatWooPrice(item.prices)}
                      </p>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-3 border border-line px-2 py-1">
                          <button
                            type="button"
                            onClick={() =>
                              void updateItem(
                                item.key,
                                Math.max(1, item.quantity - 1),
                              )
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-4 text-center text-xs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              void updateItem(item.key, item.quantity + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => void removeItem(item.key)}
                          className="text-muted hover:text-danger"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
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
              Commander
            </Link>
          </aside>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
