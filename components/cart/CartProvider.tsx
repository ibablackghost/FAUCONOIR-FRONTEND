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
import type { WooCart } from "@/lib/woocommerce/types";

type CartContextValue = {
  cart: WooCart | null;
  loading: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  refresh: () => Promise<void>;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (key: string, quantity: number) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

async function parseCart(response: Response): Promise<WooCart> {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Erreur panier");
  }
  return data as WooCart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<WooCart | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/cart", { cache: "no-store" });
      const next = await parseCart(response);
      setCart(next);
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
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      const next = await parseCart(response);
      setCart(next);
      setOpen(true);
    },
    [],
  );

  const updateItem = useCallback(async (key: string, quantity: number) => {
    const response = await fetch("/api/cart/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, quantity }),
    });
    const next = await parseCart(response);
    setCart(next);
  }, []);

  const removeItem = useCallback(async (key: string) => {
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
      open,
      setOpen,
      refresh,
      addItem,
      updateItem,
      removeItem,
    }),
    [cart, loading, open, refresh, addItem, updateItem, removeItem],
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
