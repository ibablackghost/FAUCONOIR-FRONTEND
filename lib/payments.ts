import {
  UNITECHPAY_CI_METHODS,
  UNITECHPAY_COUNTRIES,
  UNITECHPAY_GATEWAY_ID,
  UNITECHPAY_SN_METHODS,
  buildUnitechPayPaymentData,
  methodsForCountry,
  unitechNeedsOtp,
  type UnitechPayCountryCode,
  type UnitechPayMethod,
} from "@/lib/unitechpay";

export type CheckoutGatewayId = typeof UNITECHPAY_GATEWAY_ID | "cod" | string;

export type GatewayOption = {
  id: CheckoutGatewayId;
  title: string;
  description: string;
};

const GATEWAY_META: Record<string, Omit<GatewayOption, "id">> = {
  [UNITECHPAY_GATEWAY_ID]: {
    title: "Mobile Money (UnitechPay)",
    description: "Wave, Orange Money / Max It — paiement sécurisé.",
  },
  cod: {
    title: "Paiement à la livraison",
    description:
      "Commande enregistrée en livraison — validation du dépôt par la boutique avant envoi (Mali) ou espèces à la réception.",
  },
  bacs: {
    title: "Virement bancaire",
    description: "Payez par virement. La commande part après réception des fonds.",
  },
  cheque: {
    title: "Chèque",
    description: "Envoyez un chèque à l’adresse indiquée après commande.",
  },
};

export function listAvailableGateways(
  paymentMethods: string[] | undefined,
): GatewayOption[] {
  return (paymentMethods ?? []).map((id) => ({
    id,
    title: GATEWAY_META[id]?.title ?? id,
    description: GATEWAY_META[id]?.description ?? "Moyen de paiement WooCommerce.",
  }));
}

export {
  UNITECHPAY_CI_METHODS,
  UNITECHPAY_COUNTRIES,
  UNITECHPAY_GATEWAY_ID,
  UNITECHPAY_SN_METHODS,
  buildUnitechPayPaymentData,
  methodsForCountry,
  unitechNeedsOtp,
};
export type { UnitechPayCountryCode, UnitechPayMethod };
