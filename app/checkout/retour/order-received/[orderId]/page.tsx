import { CheckoutRetourView } from "@/components/checkout/CheckoutRetourView";
import { SiteShell } from "@/components/layout/SiteShell";

/**
 * UnitechPay / Woo renvoie souvent :
 * /checkout/retour/order-received/{id}?key=wc_order_xxx
 * Pas besoin d'API : l'id + la clé dans l'URL suffisent pour la conf.
 */
type PageProps = {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ key?: string; status?: string }>;
};

export default async function OrderReceivedRetourPage({
  params,
  searchParams,
}: PageProps) {
  const { orderId } = await params;
  const query = await searchParams;

  return (
    <SiteShell>
      <CheckoutRetourView
        orderId={orderId}
        orderKey={query.key}
        status={query.status || "success"}
      />
    </SiteShell>
  );
}
