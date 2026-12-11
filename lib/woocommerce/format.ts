export function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCharCode(Number(code)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCharCode(parseInt(hex, 16)),
    )
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

export function stripHtml(value: string): string {
  return decodeHtmlEntities(
    value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
  );
}

/** Affiche le prix tel que Woo le définit (code / symbole / prefix / suffix). */
export function formatWooPrice(prices: {
  price?: string;
  total_price?: string;
  currency_code?: string;
  currency_symbol?: string;
  currency_minor_unit: number;
  currency_prefix?: string;
  currency_suffix?: string;
  currency_decimal_separator?: string;
  currency_thousand_separator?: string;
}): string {
  const minor = prices.currency_minor_unit ?? 0;
  const raw = prices.price ?? prices.total_price ?? "0";
  const amount = Number(raw) / 10 ** minor;

  if (Number.isNaN(amount)) {
    return `${prices.currency_prefix ?? ""}${raw}${prices.currency_suffix ?? ""}`.trim();
  }

  const formatted = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : Math.min(minor, 2),
    maximumFractionDigits: Math.min(minor, 2),
  }).format(amount);

  const prefix = (prices.currency_prefix ?? "").trim();
  const suffix = (prices.currency_suffix ?? "").trim();
  const symbol = (prices.currency_symbol ?? "").trim();
  const code = (prices.currency_code ?? "").trim().toUpperCase();

  // Priorité Woo : prefix / suffix (ex. "25 000 CFA")
  if (prefix || suffix) {
    return `${prefix}${prefix ? " " : ""}${formatted}${suffix ? ` ${suffix}` : ""}`
      .replace(/\s+/g, " ")
      .trim();
  }

  if (symbol) {
    return `${formatted} ${symbol}`.trim();
  }

  if (code) {
    return `${formatted} ${code}`.trim();
  }

  return formatted;
}

/** Taille (ou autre variation) absente du nom déjà affiché. */
export function variationLabel(item: {
  name: string;
  variation?: { value?: string }[];
}): string {
  const name = decodeHtmlEntities(item.name);
  return (item.variation ?? [])
    .map((entry) => entry.value?.trim())
    .filter((value): value is string => Boolean(value) && !name.includes(value))
    .join(" · ");
}
