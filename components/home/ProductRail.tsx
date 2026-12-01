import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import type { WooProduct } from "@/lib/woocommerce/types";

type ProductRailProps = {
  products: WooProduct[];
  error?: string | null;
};

export function ProductRail({ products, error }: ProductRailProps) {
  return (
    <section id="produits" className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8">
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.24em] text-muted uppercase">
            Collection
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-[0.06em] text-ink uppercase sm:text-4xl">
            Pour ceux qui s&apos;entraînent
          </h2>
        </div>
        <Link
          href="/boutique"
          className="hb-link self-start text-[11px] tracking-[0.18em] uppercase sm:self-auto"
        >
          Tout voir
        </Link>
      </div>

      {error ? (
        <p className="py-16 text-center text-sm text-danger">
          Produits momentanément indisponibles.
        </p>
      ) : products.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">
          Aucun produit pour le moment.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
