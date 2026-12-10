export const CHECKOUT_COUNTRIES = [
  { code: "SN", dial: "221", label: "Sénégal", flagSrc: "/brand/flag-sn.svg" },
  {
    code: "CI",
    dial: "225",
    label: "Côte d'Ivoire",
    flagSrc: "/brand/flag-ci.svg",
  },
  { code: "ML", dial: "223", label: "Mali", flagSrc: "/brand/flag-ml.svg" },
] as const;

export type CheckoutCountryCode = (typeof CHECKOUT_COUNTRIES)[number]["code"];

export const MALI_COUNTRY_CODE: CheckoutCountryCode = "ML";
export const MALI_COD_GATEWAY_ID = "cod";

export function isMaliDepositCountry(country: string) {
  return country.toUpperCase() === MALI_COUNTRY_CODE;
}

export function dialCodeForCheckoutCountry(country: string): string {
  const found = CHECKOUT_COUNTRIES.find(
    (c) => c.code === country.toUpperCase(),
  );
  return found?.dial ?? "221";
}

export function minPhoneDigits(country: CheckoutCountryCode) {
  if (country === "CI") return 8;
  if (country === "ML") return 8;
  return 9;
}

export function defaultCityForCountry(country: CheckoutCountryCode) {
  switch (country) {
    case "ML":
      return "Bamako";
    case "CI":
      return "Abidjan";
    default:
      return "Dakar";
  }
}