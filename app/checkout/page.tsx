"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CountryFlag } from "@/components/brand/CountryFlag";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { useCart } from "@/components/cart/CartProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import {
  CHECKOUT_COUNTRIES,
  MALI_COD_GATEWAY_ID,
  defaultCityForCountry,
  isMaliDepositCountry,
  minPhoneDigits,
  type CheckoutCountryCode,
} from "@/lib/checkout-countries";
import { buildMaliCustomerNote, getMaliDepositPhone } from "@/lib/mali-deposit";
import {
  UNITECHPAY_GATEWAY_ID,
  buildUnitechPayPaymentData,
  listAvailableGateways,
  methodsForCountry,
} from "@/lib/payments";
import {
  decodeHtmlEntities,
  formatWooPrice,
  variationLabel,
} from "@/lib/woocommerce/format";
import { resolveCheckoutReturnUrl } from "@/lib/checkout-return";
import { toCheckoutAddresses } from "@/lib/woocommerce/checkout-address";

const fieldClass =
  "w-full border border-line bg-white px-4 py-3 text-sm outline-none focus:border-ink";

export default function CheckoutPage() {
  const { cart, refresh } = useCart();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [gateway, setGateway] = useState<string>("");
  const [phoneCountry, setPhoneCountry] =
    useState<CheckoutCountryCode>("SN");
  const [maliDepositRef, setMaliDepositRef] = useState("");
  const [mmMethod, setMmMethod] = useState(
    () => methodsForCountry("SN")[0].value,
  );
  const [phoneLocal, setPhoneLocal] = useState("");
  const [mmOtp, setMmOtp] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const items = cart?.items ?? [];

  const selectedCountry =
    CHECKOUT_COUNTRIES.find((c) => c.code === phoneCountry) ??
    CHECKOUT_COUNTRIES[0];

  const isMali = isMaliDepositCountry(phoneCountry);
  const maliShopPhone = getMaliDepositPhone();

  const mmMethods = useMemo(
    () => methodsForCountry(phoneCountry),
    [phoneCountry],
  );

  const gateways = useMemo(
    () => listAvailableGateways(cart?.payment_methods),
    [cart?.payment_methods],
  );

  /** COD réservé au flux Mali (côté Woo), jamais affiché au client. */
  const visibleGateways = useMemo(() => {
    if (isMali) return [];
    return gateways.filter((g) => g.id !== MALI_COD_GATEWAY_ID);
  }, [gateways, isMali]);

  useEffect(() => {
    if (!gateways.length) {
      setGateway("");
      return;
    }
    if (isMali && gateways.some((g) => g.id === MALI_COD_GATEWAY_ID)) {
      setGateway(MALI_COD_GATEWAY_ID);
      return;
    }
    if (
      !isMali &&
      gateway === MALI_COD_GATEWAY_ID &&
      visibleGateways.length > 0
    ) {
      setGateway(visibleGateways[0].id);
      return;
    }
    if (!gateways.some((g) => g.id === gateway)) {
      setGateway(visibleGateways[0]?.id ?? gateways[0].id);
    }
  }, [gateways, gateway, isMali, visibleGateways]);

  useEffect(() => {
    if (!mmMethods.length) return;
    if (!mmMethods.some((m) => m.value === mmMethod)) {
      setMmMethod(mmMethods[0].value);
      setMmOtp("");
    }
  }, [mmMethods, mmMethod]);

  const selectedMm = useMemo(
    () => mmMethods.find((m) => m.value === mmMethod) ?? mmMethods[0],
    [mmMethods, mmMethod],
  );

  const isUnitech =
    gateway === UNITECHPAY_GATEWAY_ID && !isMali;
  const needsOtp = Boolean(selectedMm?.needsOtp);
  const localMin = minPhoneDigits(phoneCountry);

  const submitLabel = pending
    ? "Traitement…"
    : isUnitech
      ? "Payer avec UnitechPay"
      : isMali
        ? "Précommander"
        : "Confirmer la commande";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);

    const paymentMethod = isMali ? MALI_COD_GATEWAY_ID : gateway;

    if (isMali && !gateways.some((g) => g.id === MALI_COD_GATEWAY_ID)) {
      setMessage(
        "Le dépôt Mali n'est pas disponible pour le moment. Contacte la boutique.",
      );
      setPending(false);
      return;
    }

    if (!paymentMethod) {
      setMessage("Aucun moyen de paiement actif dans WooCommerce.");
      setPending(false);
      return;
    }

    const billingPhone = contactPhone.trim();
    if (billingPhone.replace(/\D/g, "").length < localMin) {
      setMessage(
        `Saisis un numéro de téléphone valide (${localMin}+ chiffres).`,
      );
      setPending(false);
      return;
    }

    const mmDigits = phoneLocal.replace(/\D/g, "");
    const mmPhone = mmDigits.length >= localMin ? phoneLocal : billingPhone;

    if (
      isUnitech &&
      selectedMm.needsPhone &&
      mmPhone.replace(/\D/g, "").length < localMin
    ) {
      setMessage(
        phoneCountry === "CI"
          ? "Saisis un numéro Mobile Money ivoirien valide (ex. 07 00 00 00 00)."
          : "Saisis un numéro Mobile Money valide (9 chiffres, ex. 77…).",
      );
      setPending(false);
      return;
    }

    if (isUnitech && needsOtp && mmOtp.replace(/\D/g, "").length < 4) {
      setMessage(
        "Saisis le code OTP Orange Money (compose #144*82# sur ton téléphone).",
      );
      setPending(false);
      return;
    }

    const maliMmDigits = phoneLocal.replace(/\D/g, "");
    if (isMali && maliMmDigits.length < localMin) {
      setMessage(
        "Saisis ton numéro Mobile Money Mali (8 chiffres) utilisé pour le dépôt.",
      );
      setPending(false);
      return;
    }

    const maliPhoneForBilling =
      isMali && maliMmDigits.length >= localMin
        ? `+${selectedCountry.dial}${maliMmDigits}`
        : billingPhone;

    const { billing_address, shipping_address } = toCheckoutAddresses({
      first_name: String(form.get("first_name") || ""),
      last_name: String(form.get("last_name") || ""),
      address_1: String(form.get("address_1") || ""),
      email: String(form.get("email") || ""),
      phone: maliPhoneForBilling,
      country: phoneCountry,
      city: defaultCityForCountry(phoneCountry),
    });

    const customerNote = isMali
      ? buildMaliCustomerNote({
          dial: selectedCountry.dial,
          clientPhoneLocal: phoneLocal || contactPhone,
          depositReference: maliDepositRef,
        })
      : undefined;

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          billing_address,
          shipping_address,
          payment_method: paymentMethod,
          payment_data: isUnitech
            ? buildUnitechPayPaymentData({
                method: selectedMm.value,
                country: phoneCountry,
                phoneLocal: mmPhone,
                otp: needsOtp ? mmOtp : undefined,
              })
            : undefined,
          customer_note: customerNote,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Checkout échoué");

      const rawRedirect =
        data.payment_result?.redirect_url || data.redirect_url || null;

      await refresh();

      const status = isUnitech ? "pending" : "success";
      const nextUrl = resolveCheckoutReturnUrl({
        redirectUrl: rawRedirect,
        orderId: data.order_id,
        status,
      });

      // Paiement externe (Wave/OM) uniquement si ce n'est pas la page Woo
      if (
        typeof nextUrl === "string" &&
        nextUrl.startsWith("http") &&
        !nextUrl.includes(window.location.host)
      ) {
        window.location.assign(nextUrl);
        return;
      }

      setSuccess(true);
      setMessage(
        isUnitech
          ? data.order_id
            ? `Commande #${data.order_id} créée. Confirme le paiement sur ton téléphone.`
            : "Commande créée. Confirme le paiement sur ton téléphone."
          : isMali
            ? data.order_id
              ? `Commande #${data.order_id} enregistrée. Notre équipe vérifie ton dépôt avant l'envoi.`
              : "Commande enregistrée. Vérification du dépôt en cours."
            : data.order_id
              ? `Commande #${data.order_id} enregistrée.`
              : "Commande enregistrée.",
      );

      if (nextUrl) {
        window.setTimeout(() => {
          window.location.assign(nextUrl);
        }, isUnitech ? 1200 : 900);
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
                Coordonnées
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  name="first_name"
                  required
                  placeholder="Prénom"
                  autoComplete="given-name"
                  className={fieldClass}
                />
                <input
                  name="last_name"
                  required
                  placeholder="Nom"
                  autoComplete="family-name"
                  className={fieldClass}
                />
              </div>
              <input
                name="email"
                type="email"
                required
                placeholder="Email"
                autoComplete="email"
                className={fieldClass}
              />
              <input
                name="address_1"
                required
                placeholder="Adresse"
                autoComplete="street-address"
                className={fieldClass}
              />
              <input
                name="phone"
                type="tel"
                required
                placeholder="Numéro de téléphone"
                autoComplete="tel"
                className={fieldClass}
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />

              <button
                type="submit"
                disabled={
                  pending ||
                  success ||
                  (!isMali && !gateway) ||
                  (isMali &&
                    !gateways.some((g) => g.id === MALI_COD_GATEWAY_ID))
                }
                className="hb-btn mt-4 w-full disabled:opacity-40 lg:hidden"
              >
                {submitLabel}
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
                  {items.map((item) => {
                    const size = variationLabel(item);
                    return (
                    <li
                      key={item.key}
                      className="flex justify-between gap-3 text-sm"
                    >
                      <span className="text-muted">
                        {decodeHtmlEntities(item.name)}
                        {size ? ` · ${size}` : ""} × {item.quantity}
                      </span>
                      <span className="shrink-0 font-medium">
                        {formatWooPrice(item.prices)}
                      </span>
                    </li>
                    );
                  })}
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

                <label
                  htmlFor="checkout-country"
                  className="mt-2 text-[11px] tracking-[0.14em] text-muted uppercase"
                >
                  Pays
                </label>
                <div className="relative mt-2 flex max-w-[280px] items-center gap-2 border border-line bg-bg-soft px-2.5">
                  <CountryFlag code={selectedCountry.code} size={22} />
                  <select
                    id="checkout-country"
                    aria-label="Pays"
                    value={phoneCountry}
                    onChange={(e) => {
                      setPhoneCountry(e.target.value as CheckoutCountryCode);
                      setPhoneLocal("");
                      setMmOtp("");
                      setMaliDepositRef("");
                    }}
                    className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent py-3 pr-5 text-sm font-medium text-ink outline-none"
                  >
                    {CHECKOUT_COUNTRIES.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.label}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-2 text-[9px] text-ink"
                  >
                    ▾
                  </span>
                </div>

                {isMali ? (
                  <div className="mt-5 border border-line bg-bg-soft px-4 py-4 text-sm leading-relaxed text-ink">
                    <p className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
                      Mali — dépôt puis validation
                    </p>
                    <p className="mt-2 text-muted">
                      1. Effectue ton dépôt Mobile Money sur le numéro
                      boutique ci-dessous.
                      <br />
                      2. Indique ton numéro et la référence si tu en as une.
                      <br />
                      3. Confirme ta précommande : le gérant valide ton dépôt
                      avant l&apos;expédition.
                    </p>
                    {maliShopPhone ? (
                      <p className="mt-3 font-medium tracking-wide text-ink">
                        Dépôt : {maliShopPhone}
                      </p>
                    ) : (
                      <p className="mt-3 text-xs text-danger">
                        Numéro de dépôt non configuré (MALI_DEPOSIT_PHONE).
                      </p>
                    )}
                    <div className="mt-4">
                      <label
                        htmlFor="mali-mm-phone"
                        className="text-[11px] tracking-[0.12em] text-muted uppercase"
                      >
                        Ton numéro Mobile Money
                      </label>
                      <div className="mt-2 flex max-w-[340px] items-stretch gap-2">
                        <span className="flex shrink-0 items-center border border-line bg-white px-3 text-sm text-muted">
                          +{selectedCountry.dial}
                        </span>
                        <input
                          id="mali-mm-phone"
                          inputMode="numeric"
                          placeholder="70 00 00 00"
                          className="min-w-0 flex-1 border border-line bg-white px-3 py-3 text-sm outline-none"
                          value={phoneLocal}
                          onChange={(e) => setPhoneLocal(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <label
                      htmlFor="mali-deposit-ref"
                      className="mt-4 block text-[11px] tracking-[0.12em] text-muted uppercase"
                    >
                      Référence dépôt (optionnel)
                    </label>
                    <input
                      id="mali-deposit-ref"
                      placeholder="ID transaction Orange Money / Wave…"
                      className="mt-2 w-full max-w-[340px] border border-line bg-white px-3 py-3 text-sm outline-none"
                      value={maliDepositRef}
                      onChange={(e) => setMaliDepositRef(e.target.value)}
                    />
                  </div>
                ) : null}

                {!isMali && !visibleGateways.length ? (
                  <p className="mt-4 border border-line bg-bg-soft px-4 py-3 text-xs text-muted">
                    Aucun moyen de paiement actif dans WooCommerce.
                  </p>
                ) : null}

                {!isMali && visibleGateways.length > 0 ? (
                  <div className="mt-4 space-y-2">
                    {visibleGateways.map((option) => {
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
                ) : null}

                {isUnitech ? (
                  <div className="mt-5 border-t border-line pt-5">
                    <p className="text-[11px] tracking-[0.14em] text-muted uppercase">
                      Opérateur
                    </p>
                    <div
                      className={`mt-3 grid gap-2 ${
                        mmMethods.length > 3 ? "grid-cols-2" : "grid-cols-3"
                      }`}
                    >
                      {mmMethods.map((option) => {
                        const active = option.value === mmMethod;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              setMmMethod(option.value);
                              setMmOtp("");
                            }}
                            className={`flex flex-col items-center gap-2 border px-2 py-3 transition ${
                              active
                                ? "border-ink ring-1 ring-ink"
                                : "border-line hover:border-ink/40"
                            }`}
                          >
                            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-md bg-bg-soft text-xs font-medium tracking-wide uppercase">
                              {option.logo ? (
                                <Image
                                  src={option.logo}
                                  alt={option.label}
                                  fill
                                  sizes="44px"
                                  className="object-cover"
                                />
                              ) : (
                                option.label.slice(0, 3)
                              )}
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
                        <div className="mt-2 flex max-w-[340px] items-stretch gap-2">
                          <span className="flex shrink-0 items-center border border-line bg-bg-soft px-3 text-sm text-muted">
                            +{selectedCountry.dial}
                          </span>
                          <input
                            id="mm-phone"
                            inputMode="numeric"
                            placeholder={
                              phoneCountry === "CI"
                                ? "07 00 00 00 00"
                                : "77 000 00 00"
                            }
                            className="min-w-0 flex-1 border border-line bg-white px-3 py-3 text-sm outline-none"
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

                    {needsOtp ? (
                      <div className="mt-4">
                        <label
                          htmlFor="mm-otp"
                          className="text-[11px] tracking-[0.12em] text-muted uppercase"
                        >
                          Code OTP Orange Money
                        </label>
                        <input
                          id="mm-otp"
                          inputMode="numeric"
                          placeholder="Code reçu (#144*82#)"
                          className="mt-2 w-full max-w-[340px] border border-line bg-white px-3 py-3 text-sm outline-none"
                          value={mmOtp}
                          onChange={(e) => setMmOtp(e.target.value)}
                          required
                        />
                        <p className="mt-2 text-xs text-muted">
                          Compose <span className="font-medium">#144*82#</span>{" "}
                          pour générer le code, puis saisis-le ici.
                        </p>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={
                  pending ||
                  success ||
                  (!isMali && !gateway) ||
                  (isMali &&
                    !gateways.some((g) => g.id === MALI_COD_GATEWAY_ID))
                }
                  className="hb-btn mt-6 hidden w-full disabled:opacity-40 lg:inline-flex"
                >
                  {submitLabel}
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
