"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { decodeHtmlEntities } from "@/lib/woocommerce/format";
import type { WooCart } from "@/lib/woocommerce/types";

type CartContextValue = {
  cart: WooCart | null;
  loading: boolean;
  error: string | null;
  clearError: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  refresh: () => Promise<void>;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function friendlyCartError(raw: string): string {
  const message = decodeHtmlEntities(raw);
  if (/not enough stock|pas assez de stock|stock/i.test(message)) {
    const remaining = message.match(/(\d+)\s+remaining/i)?.[1];
    return remaining
      ? `Stock insuffisant — il ne reste que ${remaining} article${remaining === "1" ? "" : "s"}.`
      : "Stock insuffisant pour cette quantité.";
  }
  return message;
}

async function parseCart(response: Response): Promise<WooCart> {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      friendlyCartError(data.message || "Erreur panier"),
    );
  }
  return data as WooCart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<WooCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const clearError = useCallback(() => setError(null), []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/cart", { cache: "no-store" });
      const next = await parseCart(response);
      setCart(next);
      setError(null);
    } catch {
      setCart(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addItem = useCallback(
    async (productId: number, quantity = 1) => {
      setError(null);
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      try {
        const next = await parseCart(response);
        setCart(next);
        setOpen(true);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Impossible d'ajouter au panier";
        setError(message);
        setOpen(true);
        throw err;
      }
    },
    [],
  );

  const updateItem = useCallback(async (key: string, quantity: number) => {
    setError(null);
    const response = await fetch("/api/cart/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, quantity }),
    });
    try {
      const next = await parseCart(response);
      setCart(next);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Mise à jour impossible";
      setError(message);
      throw err;
    }
  }, []);

  const removeItem = useCallback(async (key: string) => {
    setError(null);
    const response = await fetch("/api/cart/remove", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    const next = await parseCart(response);
    setCart(next);
  }, []);

  const value = useMemo(
    () => ({
      cart,
      loading,
      error,
      clearError,
      open,
      setOpen,
      refresh,
      addItem,
      updateItem,
      removeItem,
    }),
    [
      cart,
      loading,
      error,
      clearError,
      open,
      refresh,
      addItem,
      updateItem,
      removeItem,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
