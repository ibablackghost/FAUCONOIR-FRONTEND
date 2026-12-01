"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import {
  UNITECHPAY_GATEWAY_ID,
  UNITECHPAY_SN_METHODS,
  buildUnitechPayPaymentData,
  listAvailableGateways,
} from "@/lib/payments";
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
  const [gateway, setGateway] = useState<string>("");
  const [mmMethod, setMmMethod] = useState(UNITECHPAY_SN_METHODS[0].value);
  const [phoneLocal, setPhoneLocal] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const items = cart?.items ?? [];

  const gateways = useMemo(
    () => listAvailableGateways(cart?.payment_methods),
    [cart?.payment_methods],
  );

  useEffect(() => {
    if (!gateways.length) {
      setGateway("");
      return;
    }
    if (!gateways.some((g) => g.id === gateway)) {
      setGateway(gateways[0].id);
    }
  }, [gateways, gateway]);

  const selectedMm = useMemo(
    () =>
      UNITECHPAY_SN_METHODS.find((m) => m.value === mmMethod) ??
      UNITECHPAY_SN_METHODS[0],
    [mmMethod],
  );

  const isUnitech = gateway === UNITECHPAY_GATEWAY_ID;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);

    if (!gateway) {
      setMessage("Aucun moyen de paiement actif dans WooCommerce.");
      setPending(false);
      return;
    }

    if (
      isUnitech &&
      selectedMm.needsPhone &&
      phoneLocal.replace(/\D/g, "").length < 9
    ) {
      setMessage("Saisis un numéro Mobile Money valide (9 chiffres, ex. 77…).");
      setPending(false);
      return;
    }

    const billingPhone = contactPhone || phoneLocal;
    const billing_address = {
      first_name: String(form.get("first_name") || ""),
      last_name: String(form.get("last_name") || ""),
      address_1: String(form.get("address_1") || ""),
      city: String(form.get("city") || ""),
      postcode: String(form.get("postcode") || ""),
      country: String(form.get("country") || "SN"),
      email: String(form.get("email") || ""),
      phone: billingPhone,
      state: String(form.get("state") || ""),
    };

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing_address,
          shipping_address: billing_address,
          payment_method: gateway,
          payment_data: isUnitech
            ? buildUnitechPayPaymentData({
                method: selectedMm.value,
                country: "SN",
                phoneLocal,
              })
            : undefined,
          customer_note: String(form.get("note") || ""),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Checkout échoué");

      const redirect =
        data.payment_result?.redirect_url || data.redirect_url || null;

      await refresh();

      if (typeof redirect === "string" && redirect.startsWith("http")) {
        window.location.assign(redirect);
        return;
      }

      setSuccess(true);
      if (isUnitech) {
        setMessage(
          data.order_id
            ? `Commande #${data.order_id} créée. Confirme le paiement sur ton téléphone.`
            : "Commande créée. Confirme le paiement sur ton téléphone.",
        );
        if (data.order_id) {
          window.setTimeout(() => {
            window.location.assign(
              `/checkout/retour?status=pending&order_id=${data.order_id}`,
            );
          }, 1200);
        }
      } else {
        setMessage(
          data.order_id
            ? `Commande #${data.order_id} enregistrée. Paiement à la livraison.`
            : "Commande enregistrée.",
        );
        if (data.order_id) {
          window.setTimeout(() => {
            window.location.assign(
              `/checkout/retour?status=success&order_id=${data.order_id}`,
            );
          }, 900);
        }
      }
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
          <form
            onSubmit={onSubmit}
            className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.85fr] lg:items-start"
          >
            <section className="space-y-3">
              <h2 className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
                Livraison
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  name="first_name"
                  required
                  placeholder="Prénom"
                  className={fieldClass}
                />
                <input
                  name="last_name"
                  required
                  placeholder="Nom"
                  className={fieldClass}
                />
              </div>
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                className={fieldClass}
              />
              <input
                name="phone"
                placeholder="Téléphone (contact)"
                className={fieldClass}
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
              <input
                name="address_1"
                required
                placeholder="Adresse"
                className={fieldClass}
              />
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  name="city"
                  required
                  placeholder="Ville"
                  className={fieldClass}
                />
                <input
                  name="postcode"
                  required
                  placeholder="Code postal"
                  className={fieldClass}
                />
                <input
                  name="country"
                  defaultValue="SN"
                  required
                  placeholder="Pays"
                  className={fieldClass}
                />
              </div>
              <textarea
                name="note"
                rows={3}
                placeholder="Note"
                className={fieldClass}
              />

              <button
                type="submit"
                disabled={pending || success || !gateway}
                className="hb-btn mt-4 w-full disabled:opacity-40 lg:hidden"
              >
                {pending
                  ? "Traitement…"
                  : isUnitech
                    ? "Payer avec UnitechPay"
                    : "Confirmer la commande"}
              </button>
              {message ? (
                <p
                  className={`text-sm lg:hidden ${success ? "text-ok" : "text-danger"}`}
                >
                  {message}
                </p>
              ) : null}
            </section>

            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="border border-line bg-white p-6">
                <h2 className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
                  Commande
                </h2>
                <ul className="mt-5 space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-muted">
                        {decodeHtmlEntities(item.name)} × {item.quantity}
                      </span>
                      <span className="shrink-0 font-medium">
                        {formatWooPrice(item.prices)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex justify-between border-t border-line pt-4">
                  <span className="text-sm text-muted">Total</span>
                  <span className="text-lg font-medium tracking-wide">
                    {cart ? formatWooPrice(cart.totals) : "—"}
                  </span>
                </div>
              </div>

              <div className="border border-line bg-white p-6">
                <h2 className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">
                  Paiement
                </h2>

                {!gateways.length ? (
                  <p className="mt-4 border border-line bg-bg-soft px-4 py-3 text-xs text-muted">
                    Aucun moyen de paiement actif dans WooCommerce.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2">
                    {gateways.map((option) => {
                      const active = option.id === gateway;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setGateway(option.id)}
                          className={`flex w-full items-center gap-3 border px-3 py-3 text-left transition ${
                            active
                              ? "border-ink bg-bg-soft"
                              : "border-line hover:border-ink/40"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                              active ? "border-ink" : "border-line"
                            }`}
                          >
                            {active ? (
                              <span className="h-2 w-2 rounded-full bg-ink" />
                            ) : null}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium">
                              {option.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted">
                              {option.description}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {isUnitech ? (
                  <div className="mt-5 border-t border-line pt-5">
                    <p className="text-[11px] tracking-[0.14em] text-muted uppercase">
                      Opérateur
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {UNITECHPAY_SN_METHODS.map((option) => {
                        const active = option.value === mmMethod;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setMmMethod(option.value)}
                            className={`flex flex-col items-center gap-2 border px-2 py-3 transition ${
                              active
                                ? "border-ink ring-1 ring-ink"
                                : "border-line hover:border-ink/40"
                            }`}
                          >
                            <span className="relative h-11 w-11 overflow-hidden rounded-md">
                              <Image
                                src={option.logo}
                                alt={option.label}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            </span>
                            <span className="text-center text-[10px] leading-tight font-medium tracking-wide uppercase">
                              {option.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedMm.needsPhone ? (
                      <div className="mt-4">
                        <label
                          htmlFor="mm-phone"
                          className="text-[11px] tracking-[0.12em] text-muted uppercase"
                        >
                          Numéro Mobile Money
                        </label>
                        <div className="mt-2 flex border border-line">
                          <span className="flex items-center bg-bg-soft px-3 text-sm text-muted">
                            +221
                          </span>
                          <input
                            id="mm-phone"
                            inputMode="numeric"
                            placeholder="77 000 00 00"
                            className="w-full bg-white px-4 py-3 text-sm outline-none"
                            value={phoneLocal}
                            onChange={(e) => setPhoneLocal(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="mt-4 text-xs leading-relaxed text-muted">
                        Un QR Orange Money s&apos;affichera après confirmation.
                      </p>
                    )}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={pending || success || !gateway}
                  className="hb-btn mt-6 hidden w-full disabled:opacity-40 lg:inline-flex"
                >
                  {pending
                    ? "Traitement…"
                    : isUnitech
                      ? "Payer avec UnitechPay"
                      : "Confirmer la commande"}
                </button>
                {message ? (
                  <p
                    className={`mt-3 hidden text-sm lg:block ${success ? "text-ok" : "text-danger"}`}
                  >
                    {message}
                  </p>
                ) : null}
              </div>
            </aside>
          </form>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
