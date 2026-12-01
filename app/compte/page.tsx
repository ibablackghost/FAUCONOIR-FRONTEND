import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";

export default function ComptePage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-8">
        <h1 className="text-2xl font-medium tracking-[0.12em] uppercase sm:text-3xl">
          Mon compte
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Connexion client via WooCommerce à venir. Panier et checkout sont déjà
          disponibles.
        </p>

        <div className="mt-10 space-y-3">
          <Link href="/panier" className="hb-btn-ghost block w-full text-center">
            Voir mon panier
          </Link>
          <Link href="/boutique" className="hb-btn block w-full text-center">
            Continuer vos achats
          </Link>
        </div>

        <form className="mt-12 space-y-3 opacity-50">
          <p className="text-[11px] tracking-[0.16em] text-muted uppercase">
            Connexion — bientôt
          </p>
          <input
            disabled
            type="email"
            placeholder="Email"
            className="w-full border border-line px-4 py-3 text-sm"
          />
          <input
            disabled
            type="password"
            placeholder="Mot de passe"
            className="w-full border border-line px-4 py-3 text-sm"
          />
          <button type="button" disabled className="hb-btn w-full opacity-40">
            Se connecter
          </button>
        </form>
      </div>
    </SiteShell>
  );
}
