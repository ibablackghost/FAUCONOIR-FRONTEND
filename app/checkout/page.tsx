"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import {
  decodeHtmlEntities,
  formatWooPrice,
} from "@/lib/woocommerce/format";

const fieldClass =
  "w-full border border-line bg-white px-4 py-3 text-sm outline-none focus:border-ink";

export default function CheckoutPage() {
  const { cart, refresh } = useCart();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const items = cart?.items ?? [];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const billing_address = {
      first_name: String(form.get("first_name") || ""),
      last_name: String(form.get("last_name") || ""),
      address_1: String(form.get("address_1") || ""),
      city: String(form.get("city") || ""),
      postcode: String(form.get("postcode") || ""),
      country: String(form.get("country") || "SN"),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      state: String(form.get("state") || ""),
    };

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing_address,
          shipping_address: billing_address,
          payment_method: cart?.payment_methods?.[0],
          customer_note: String(form.get("note") || ""),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Checkout échoué");
      setSuccess(true);
      setMessage("Commande envoyée à WooCommerce.");
      await refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Impossible de finaliser. Vérifie les paiements WooCommerce.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink">
      <TopBar />
      <Header />
      <main className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8">
        <h1 className="text-2xl font-medium tracking-[0.12em] uppercase sm:text-3xl">
          Checkout
        </h1>

        {items.length === 0 && !success ? (
          <div className="mt-16 text-center">
            <p className="text-sm text-muted">Aucun article à commander.</p>
            <Link href="/boutique" className="hb-btn mt-6 inline-flex">
              Boutique
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input name="first_name" required placeholder="Prénom" className={fieldClass} />
                <input name="last_name" required placeholder="Nom" className={fieldClass} />
              </div>
              <input name="email" type="email" required placeholder="Email" className={fieldClass} />
              <input name="phone" placeholder="Téléphone" className={fieldClass} />
              <input name="address_1" required placeholder="Adresse" className={fieldClass} />
              <div className="grid gap-3 sm:grid-cols-3">
                <input name="city" required placeholder="Ville" className={fieldClass} />
                <input name="postcode" required placeholder="Code postal" className={fieldClass} />
                <input name="country" defaultValue="SN" required placeholder="Pays" className={fieldClass} />
              </div>
              <textarea name="note" rows={3} placeholder="Note" className={fieldClass} />
              {(!cart?.payment_methods || cart.payment_methods.length === 0) && (
                <p className="border border-line bg-bg-soft px-4 py-3 text-xs text-muted">
                  Aucun moyen de paiement actif dans WooCommerce pour l’instant.
                </p>
              )}
              <button
                type="submit"
                disabled={pending || success}
                className="hb-btn w-full disabled:opacity-40"
              >
                {pending ? "Traitement…" : "Confirmer la commande"}
              </button>
              {message ? (
                <p className={`text-sm ${success ? "text-ok" : "text-danger"}`}>
                  {message}
                </p>
              ) : null}
            </form>

            <aside className="h-fit border border-line p-6">
              <h2 className="text-sm font-medium tracking-[0.16em] uppercase">
                Commande
              </h2>
              <ul className="mt-4 space-y-3">
                {items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-3 text-sm">
                    <span className="text-muted">
                      {decodeHtmlEntities(item.name)} × {item.quantity}
                    </span>
                    <span>{formatWooPrice(item.prices)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between border-t border-line pt-4 text-sm">
                <span className="text-muted">Total</span>
                <span className="font-medium">
                  {cart ? formatWooPrice(cart.totals) : "—"}
                </span>
              </div>
            </aside>
          </div>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
