import Link from "next/link";
import { ConfettiBurst } from "@/components/checkout/ConfettiBurst";

type CheckoutRetourViewProps = {
  orderId?: string | null;
  orderKey?: string | null;
  status?: string | null;
};

export function CheckoutRetourView({
  orderId,
  orderKey,
  status,
}: CheckoutRetourViewProps) {
  const normalized = (status || "").toLowerCase();
  const pending =
    normalized === "pending" ||
    normalized === "failed" ||
    normalized === "cancelled";
  const ok = !pending;

  return (
    <>
      {ok ? <ConfettiBurst /> : null}
      <main className="relative z-[1] mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-center justify-center px-4 py-16 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.22em] text-[#a88955] uppercase">
          FAUCONOIR
        </p>
        <h1 className="mt-4 text-3xl font-medium tracking-[0.08em] text-ink uppercase sm:text-4xl">
          {ok ? "Commande reçue" : "Paiement en attente"}
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
          {ok
            ? "Merci. Ta commande est enregistrée. Tu recevras une confirmation par email."
            : "Confirme le paiement sur ton téléphone (Wave / Orange Money). La validation peut prendre quelques instants."}
        </p>
        {orderId ? (
          <p className="mt-6 border border-line bg-white px-5 py-3 text-xs tracking-[0.14em] text-ink uppercase">
            Commande #{orderId}
          </p>
        ) : null}
        {orderKey ? (
          <p className="mt-3 max-w-full truncate px-2 text-[10px] tracking-wide text-muted">
            Réf. {orderKey}
          </p>
        ) : null}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/boutique" className="hb-btn">
            Continuer vos achats
          </Link>
          <Link href="/" className="hb-btn-ghost">
            Accueil
          </Link>
        </div>
      </main>
    </>
  );
}
