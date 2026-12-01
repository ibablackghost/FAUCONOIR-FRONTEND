"use client";

import { Loader2, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

type ProductBuyBoxProps = {
  productId: number;
  disabled?: boolean;
  price: string;
  inStock: boolean;
};

export function ProductBuyBox({
  productId,
  disabled,
  price,
  inStock,
}: ProductBuyBoxProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onAdd() {
    if (disabled || pending) return;
    setPending(true);
    setError(null);
    try {
      await addItem(productId, qty);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur panier");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
        <p className="text-2xl font-medium tracking-wide text-ink">{price}</p>
        <p
          className={`text-[11px] tracking-[0.14em] uppercase ${
            inStock ? "text-ok" : "text-danger"
          }`}
        >
          {inStock ? "En stock" : "Épuisé"}
        </p>
      </div>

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
        disabled={disabled || pending}
        onClick={() => void onAdd()}
        className="hb-btn w-full disabled:cursor-not-allowed disabled:opacity-40"
      >
        {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {inStock ? "Ajouter au panier" : "Indisponible"}
      </button>

      {error ? <p className="text-xs text-danger">{error}</p> : null}
    </div>
  );
}
