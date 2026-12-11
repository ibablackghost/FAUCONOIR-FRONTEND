"use client";

import { Loader2, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

export type ProductSizeOption = {
  id: number;
  label: string;
  price: string;
  inStock: boolean;
  purchasable: boolean;
};

type ProductBuyBoxProps = {
  productId: number;
  disabled?: boolean;
  price: string;
  inStock: boolean;
  sizes?: ProductSizeOption[];
};

export function ProductBuyBox({
  productId,
  disabled,
  price,
  inStock,
  sizes = [],
}: ProductBuyBoxProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasSizes = sizes.length > 0;
  const selected = sizes.find((size) => size.id === selectedId) ?? null;
  const shownPrice = selected?.price ?? price;
  const shownInStock = selected ? selected.inStock : inStock;
  const canAdd = hasSizes
    ? Boolean(selected?.inStock && selected.purchasable)
    : !disabled && inStock;

  async function onAdd() {
    if (pending) return;
    if (hasSizes && !selected) {
      setError("Choisis une taille.");
      return;
    }
    if (!canAdd) return;
    setPending(true);
    setError(null);
    try {
      await addItem(selected?.id ?? productId, qty);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur panier");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
        <p className="text-2xl font-medium tracking-wide text-ink">{shownPrice}</p>
        <p
          className={`text-[11px] tracking-[0.14em] uppercase ${
            shownInStock ? "text-ok" : "text-danger"
          }`}
        >
          {shownInStock ? "En stock" : "Épuisé"}
        </p>
      </div>

      {hasSizes ? (
        <div>
          <p className="text-[11px] tracking-[0.14em] text-muted uppercase">
            Taille
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((size) => {
              const unavailable = !size.inStock || !size.purchasable;
              const active = size.id === selectedId;
              return (
                <button
                  key={size.id}
                  type="button"
                  disabled={unavailable || pending}
                  onClick={() => {
                    setSelectedId(size.id);
                    setError(null);
                  }}
                  className={`min-w-14 border px-4 py-3 text-xs font-medium tracking-[0.12em] uppercase transition ${
                    active
                      ? "border-ink bg-ink text-white"
                      : "border-line text-ink hover:border-ink"
                  } disabled:cursor-not-allowed disabled:opacity-35 disabled:line-through`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <p className="text-[11px] tracking-[0.14em] text-muted uppercase">
          Quantité
        </p>
        <div className="ml-auto flex items-center border border-line">
          <button
            type="button"
            aria-label="Diminuer"
            disabled={qty <= 1 || pending}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-bg-soft disabled:opacity-30"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <span className="min-w-10 text-center text-sm tabular-nums">{qty}</span>
          <button
            type="button"
            aria-label="Augmenter"
            disabled={pending || qty >= 10}
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="flex h-11 w-11 items-center justify-center text-ink transition hover:bg-bg-soft disabled:opacity-30"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <button
        type="button"
        disabled={pending || (hasSizes ? false : disabled || !inStock)}
        onClick={() => void onAdd()}
        className="hb-btn w-full disabled:cursor-not-allowed disabled:opacity-40"
      >
        {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {hasSizes || inStock ? "Ajouter au panier" : "Indisponible"}
      </button>

      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
