/** Gateway ID du plugin WordPress UnitechPay. */
export const UNITECHPAY_GATEWAY_ID = "unitechpay_gateway";

export type UnitechPayMethod = {
  value: string;
  label: string;
  hint: string;
  needsPhone: boolean;
  logo: string;
};

/** Méthodes Sénégal alignées sur le plugin WooCommerce. */
export const UNITECHPAY_SN_METHODS: UnitechPayMethod[] = [
  {
    value: "wave",
    label: "Wave",
    hint: "Paiement mobile",
    needsPhone: true,
    logo: "/brand/wave.png",
  },
  {
    value: "orange_qr",
    label: "Orange Money",
    hint: "QR Code / Max It",
    needsPhone: false,
    logo: "/brand/OM.png",
  },
  {
    value: "orange_maxit",
    label: "Max It",
    hint: "Application Orange",
    needsPhone: true,
    logo: "/brand/OM.png",
  },
];

export const UNITECHPAY_COUNTRIES = [
  { code: "SN", dial: "221", label: "Sénégal", flagSrc: "/brand/flag-sn.svg" },
  { code: "CI", dial: "225", label: "Côte d'Ivoire", flagSrc: "/brand/flag-ci.svg" },
] as const;

export type UnitechPayCountryCode = (typeof UNITECHPAY_COUNTRIES)[number]["code"];

export function dialCodeForCountry(country: string): string {
  const found = UNITECHPAY_COUNTRIES.find(
    (c) => c.code === country.toUpperCase(),
  );
  return found?.dial ?? "221";
}

export function buildUnitechPayPaymentData(input: {
  method: string;
  country?: string;
  phoneLocal?: string;
  otp?: string;
}): { key: string; value: string }[] {
  const country = (input.country || "SN").toUpperCase();
  const local = (input.phoneLocal || "").replace(/\D/g, "");
  const dial = dialCodeForCountry(country);
  const composed = local ? `+${dial}${local}` : "";

  return [
    { key: "unitechpay_payment_method", value: input.method },
    { key: "unitechpay_country", value: country },
    { key: "unitechpay_phone_local", value: local },
    { key: "unitechpay_phone", value: composed },
    { key: "unitechpay_otp", value: (input.otp || "").replace(/\D/g, "") },
  ];
}

export function isUnitechPayEnabled(paymentMethods: string[] | undefined) {
  return (paymentMethods ?? []).includes(UNITECHPAY_GATEWAY_ID);
}
