"use client";

import { Minus, Plus } from "lucide-react";
import type { WooCartItem } from "@/lib/woocommerce/types";

type CartQtyControlsProps = {
  item: WooCartItem;
  onChange: (quantity: number) => void;
  disabled?: boolean;
};

export function CartQtyControls({
  item,
  onChange,
  disabled = false,
}: CartQtyControlsProps) {
  const min = item.quantity_limits?.minimum ?? 1;
  const max = item.quantity_limits?.maximum ?? 99;
  const editable = item.quantity_limits?.editable !== false;
  const atMin = item.quantity <= min;
  const atMax = item.quantity >= max;

  return (
    <div className="flex items-center gap-3 border border-line px-2 py-1">
      <button
        type="button"
        aria-label="Diminuer"
        disabled={disabled || !editable || atMin}
        onClick={() => onChange(Math.max(min, item.quantity - 1))}
        className="disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus className="h-3 w-3" />
      </button>
      <span className="min-w-4 text-center text-xs tabular-nums">
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label="Augmenter"
        disabled={disabled || !editable || atMax}
        title={atMax ? `Stock max : ${max}` : undefined}
        onClick={() => onChange(Math.min(max, item.quantity + 1))}
        className="disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}
