"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandLoader } from "@/components/brand/BrandLoader";
import {
  decodeHtmlEntities,
  formatWooPrice,
} from "@/lib/woocommerce/format";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { cart, open, setOpen, updateItem, removeItem, loading } = useCart();
  const items = cart?.items ?? [];

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Fermer le panier"
            className="fixed inset-0 z-40 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="text-sm font-medium tracking-[0.18em] uppercase">
                  Panier
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {cart?.items_count ?? 0} article
                  {(cart?.items_count ?? 0) > 1 ? "s" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {loading && !cart ? (
                <div className="flex justify-center py-16">
                  <BrandLoader />
                </div>
              ) : items.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-muted">Votre panier est vide.</p>
                  <Link
                    href="/boutique"
                    onClick={() => setOpen(false)}
                    className="hb-btn mt-6 inline-flex"
                  >
                    Continuer
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const image = item.images[0];
                  const name = decodeHtmlEntities(item.name);
                  return (
                    <div key={item.key} className="flex gap-4">
                      <div className="relative h-28 w-20 shrink-0 bg-bg-soft">
                        {image?.src ? (
                          <Image
                            src={image.src}
                            alt={name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium">{name}</p>
                        <p className="mt-1 text-sm text-muted">
                          {formatWooPrice(item.prices)}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-3 border border-line px-2 py-1">
                            <button
                              type="button"
                              aria-label="Diminuer"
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
                              aria-label="Augmenter"
                              onClick={() =>
                                void updateItem(item.key, item.quantity + 1)
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label="Retirer"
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
            </div>

            <div className="border-t border-line px-5 py-5">
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-muted">Total</span>
                <span className="font-medium">
                  {cart ? formatWooPrice(cart.totals) : "—"}
                </span>
              </div>
              <div className="grid gap-2">
                <Link
                  href="/panier"
                  onClick={() => setOpen(false)}
                  className="hb-btn-ghost w-full"
                >
                  Voir le panier
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="hb-btn w-full"
                >
                  Commander
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
