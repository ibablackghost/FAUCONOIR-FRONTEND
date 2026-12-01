import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

type RetourPageProps = {
  searchParams: Promise<{
    status?: string;
    order_id?: string;
  }>;
};

export default async function CheckoutRetourPage({
  searchParams,
}: RetourPageProps) {
  const params = await searchParams;
  const status = (params.status || "").toLowerCase();
  const ok =
    status === "completed" ||
    status === "success" ||
    status === "paid" ||
    !status;

  return (
    <SiteShell>
      <main className="mx-auto flex min-h-[60vh] max-w-[720px] flex-col items-center justify-center px-4 py-16 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#a88955] uppercase">
          UnitechPay
        </p>
        <h1 className="mt-4 text-3xl font-medium tracking-[0.08em] text-ink uppercase sm:text-4xl">
          {ok ? "Paiement reçu" : "Paiement en attente"}
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
          {ok
            ? "Merci. Ta commande est enregistrée. La confirmation mobile money peut prendre quelques instants via WooCommerce."
            : "Le paiement n'est pas encore confirmé. Vérifie ton téléphone (Wave / Orange Money) ou réessaie depuis le panier."}
        </p>
        {params.order_id ? (
          <p className="mt-4 text-xs tracking-[0.12em] text-muted uppercase">
            Commande #{params.order_id}
          </p>
        ) : null}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/boutique" className="hb-btn">
            Continuer
          </Link>
          <Link href="/compte" className="hb-btn-ghost">
            Mon compte
          </Link>
        </div>
      </main>
    </SiteShell>
  );
}
