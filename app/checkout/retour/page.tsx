import { CheckoutRetourView } from "@/components/checkout/CheckoutRetourView";
import { SiteShell } from "@/components/layout/SiteShell";

type RetourPageProps = {
  searchParams: Promise<{
    status?: string;
    order_id?: string;
    key?: string;
  }>;
};

export default async function CheckoutRetourPage({
  searchParams,
}: RetourPageProps) {
  const params = await searchParams;

  return (
    <SiteShell>
      <CheckoutRetourView
        orderId={params.order_id}
        orderKey={params.key}
        status={params.status}
      />
    </SiteShell>
  );
}
