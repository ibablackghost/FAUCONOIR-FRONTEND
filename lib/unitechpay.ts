/** Gateway ID du plugin WordPress UnitechPay. */
export const UNITECHPAY_GATEWAY_ID = "unitechpay_gateway";

export type UnitechPayMethod = {
  value: string;
  label: string;
  hint: string;
  needsPhone: boolean;
  needsOtp?: boolean;
  logo?: string;
};

/** Méthodes Sénégal (API locale Unitech). */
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

/**
 * Méthodes Côte d'Ivoire (Bictorys / intl).
 * Valeurs exactes du plugin : wave_money, orange_money, mtn_money, moov.
 */
export const UNITECHPAY_CI_METHODS: UnitechPayMethod[] = [
  {
    value: "wave_money",
    label: "Wave",
    hint: "Wave Côte d'Ivoire",
    needsPhone: true,
    logo: "/brand/wave.png",
  },
  {
    value: "orange_money",
    label: "Orange Money",
    hint: "OTP requis (#144*82#)",
    needsPhone: true,
    needsOtp: true,
    logo: "/brand/OM.png",
  },
  {
    value: "mtn_money",
    label: "MTN MoMo",
    hint: "Mobile Money MTN",
    needsPhone: true,
  },
  {
    value: "moov",
    label: "Moov Money",
    hint: "Moov Côte d'Ivoire",
    needsPhone: true,
  },
];

export const UNITECHPAY_COUNTRIES = [
  { code: "SN", dial: "221", label: "Sénégal", flagSrc: "/brand/flag-sn.svg" },
  {
    code: "CI",
    dial: "225",
    label: "Côte d'Ivoire",
    flagSrc: "/brand/flag-ci.svg",
  },
] as const;

export type UnitechPayCountryCode =
  (typeof UNITECHPAY_COUNTRIES)[number]["code"];

export function methodsForCountry(country: string): UnitechPayMethod[] {
  const code = country.toUpperCase();
  if (code === "CI") return UNITECHPAY_CI_METHODS;
  if (code === "SN") return UNITECHPAY_SN_METHODS;
  return [];
}

export function dialCodeForCountry(country: string): string {
  const found = UNITECHPAY_COUNTRIES.find(
    (c) => c.code === country.toUpperCase(),
  );
  return found?.dial ?? "221";
}

export function unitechNeedsOtp(country: string, method: string): boolean {
  return (
    method === "orange_money" &&
    ["CI", "BF"].includes(country.toUpperCase())
  );
}

export function buildUnitechPayPaymentData(input: {
  method: string;
  country?: string;
  phoneLocal?: string;
  otp?: string;
}): { key: string; value: string }[] {
  const country = (input.country || "SN").toUpperCase();
  let local = (input.phoneLocal || "").replace(/\D/g, "");
  const dial = dialCodeForCountry(country);

  // Si le client a collé l'indicatif, on le retire du local
  if (dial && local.startsWith(dial) && local.length > 9) {
    local = local.slice(dial.length);
  }
  if (local.startsWith("00" + dial)) {
    local = local.slice(2 + dial.length);
  }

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
