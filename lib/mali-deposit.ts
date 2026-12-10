/** Numéro marchand affiché au client pour le dépôt (ex. Orange Money Mali). */
export function getMaliDepositPhone(): string {
  return (process.env.MALI_DEPOSIT_PHONE ?? "").trim();
}

export function buildMaliCustomerNote(input: {
  dial: string;
  clientPhoneLocal: string;
  depositReference?: string;
}) {
  const local = input.clientPhoneLocal.replace(/\D/g, "");
  const composed = local ? `+${input.dial}${local}` : "";
  const shopLine = getMaliDepositPhone();

  const lines = [
    "=== MALI — Dépôt Mobile Money (à valider par le gérant) ===",
    `Pays client: Mali`,
    `Téléphone client (Mobile Money): ${composed || local}`,
  ];

  if (shopLine) {
    lines.push(`Numéro de dépôt boutique: ${shopLine}`);
  }

  const ref = (input.depositReference ?? "").trim();
  if (ref) {
    lines.push(`Référence / ID transaction dépôt: ${ref}`);
  }

  lines.push(
    "Méthode Woo: Paiement à la livraison (COD).",
    "→ Ne pas expédier tant que le dépôt n'est pas confirmé dans le back-office.",
  );

  return lines.join("\n");
}