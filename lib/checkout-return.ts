/**
 * Si Woo / Unitech renvoie la page "order-received" WordPress,
 * on ramène le client sur le front Next.js.
 */
export function resolveCheckoutReturnUrl(options: {
  redirectUrl?: string | null;
  orderId?: number | string | null;
  status: "success" | "pending" | "failed";
}): string | null {
  const { redirectUrl, orderId, status } = options;
  const orderQuery = orderId ? `&order_id=${orderId}` : "";
  const localReturn = `/checkout/retour?status=${status}${orderQuery}`;

  if (!redirectUrl || typeof redirectUrl !== "string") {
    return orderId ? localReturn : null;
  }

  try {
    const url = new URL(redirectUrl, window.location.origin);
    const path = url.pathname.toLowerCase();
    const isWooThankYou = path.includes("order-received");

    // Extraire l'id commande depuis /order-received/31/ si besoin
    let resolvedOrderId = orderId;
    if (!resolvedOrderId) {
      const match = path.match(/order-received\/(\d+)/);
      if (match) resolvedOrderId = match[1];
    }

    if (isWooThankYou) {
      const q = resolvedOrderId ? `&order_id=${resolvedOrderId}` : "";
      return `/checkout/retour?status=${status}${q}`;
    }

    // Redirection externe (Wave / OM / Unitech) : conserver
    if (url.origin !== window.location.origin) {
      return url.toString();
    }
  } catch {
    // ignore
  }

  return orderId ? localReturn : redirectUrl;
}
