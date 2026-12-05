export type CheckoutBillingAddress = {
  first_name: string;
  last_name: string;
  company: string;
  address_1: string;
  address_2: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  email: string;
  phone: string;
};

/** Schema shipping Store API — sans email. */
export type CheckoutShippingAddress = Omit<CheckoutBillingAddress, "email">;

/** Défauts SN (ville seule ; state/postcode laissés vides si non requis côté Woo). */
const SN_DEFAULTS = {
  city: "Dakar",
  state: "",
  postcode: "",
  country: "SN",
} as const;

export function toCheckoutAddresses(input: {
  first_name: string;
  last_name: string;
  address_1: string;
  city?: string;
  postcode?: string;
  country?: string;
  email: string;
  phone?: string;
  state?: string;
  company?: string;
  address_2?: string;
}): {
  billing_address: CheckoutBillingAddress;
  shipping_address: CheckoutShippingAddress;
} {
  const country = (input.country || SN_DEFAULTS.country)
    .trim()
    .toUpperCase()
    .slice(0, 2);

  const billing_address: CheckoutBillingAddress = {
    first_name: input.first_name.trim(),
    last_name: input.last_name.trim(),
    company: (input.company ?? "").trim(),
    address_1: input.address_1.trim(),
    address_2: (input.address_2 ?? "").trim(),
    city: (input.city ?? "").trim() || SN_DEFAULTS.city,
    state: (input.state ?? "").trim() || SN_DEFAULTS.state,
    postcode: (input.postcode ?? "").trim() || SN_DEFAULTS.postcode,
    country,
    email: input.email.trim(),
    phone: (input.phone ?? "").trim(),
  };

  const { email: _email, ...shipping_address } = billing_address;

  return { billing_address, shipping_address };
}
