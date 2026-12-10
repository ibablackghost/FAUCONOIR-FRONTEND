import Image from "next/image";
import { Suspense } from "react";
import { BoutiqueToolbar } from "@/components/boutique/BoutiqueToolbar";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductCard } from "@/components/products/ProductCard";
import {
  decodeHtmlEntities,
  stripHtml,
} from "@/lib/woocommerce/format";
import { getCategories } from "@/lib/woocommerce/categories";
import { getProducts } from "@/lib/woocommerce/products";
import type { GetProductsParams, WooProduct } from "@/lib/woocommerce/types";

export const dynamic = "force-dynamic";

type BoutiquePageProps = {
  searchParams: Promise<{
    q?: string;
    categorie?: string;
    tri?: string;
  }>;
};

function sortParams(tri?: string): Pick<GetProductsParams, "orderby" | "order"> {
  switch (tri) {
    case "prix-asc":
      return { orderby: "price", order: "asc" };
    case "prix-desc":
      return { orderby: "price", order: "desc" };
    case "nom":
      return { orderby: "title", order: "asc" };
    default:
      return { orderby: "date", order: "desc" };
  }
}

function matchesQuery(product: WooProduct, query: string): boolean {
  const q = query.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const haystack = [
    decodeHtmlEntities(product.name),
    product.slug,
    stripHtml(product.short_description || ""),
    stripHtml(product.description || ""),
    ...(product.categories?.map((c) => c.name) ?? []),
  ]
    .join(" ")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

  return q.split(/\s+/).filter(Boolean).every((term) => haystack.includes(term));
}

export default async function BoutiquePage({ searchParams }: BoutiquePageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const categorySlug = params.categorie?.trim() ?? "";
  const tri = params.tri?.trim() ?? "nouveautes";

  let products: WooProduct[] = [];
  let categories: { id: number; name: string; slug: string }[] = [];
  let error: string | null = null;

  try {
    categories = await getCategories();
    const category = categories.find((c) => c.slug === categorySlug);
    products = await getProducts({
      perPage: 100,
      // Woo search + orderby prix est parfois capricieux : on filtre aussi côté app
      search: query || undefined,
      category: category?.id,
      ...sortParams(tri),
    });

    if (query) {
      const local = products.filter((p) => matchesQuery(p, query));
      if (local.length > 0) {
        products = local;
      } else {
        // Fallback si l'API search ne renvoie rien d'utile
        const all = await getProducts({
          perPage: 100,
          category: category?.id,
          ...sortParams(tri),
        });
        products = all.filter((p) => matchesQuery(p, query));
      }
    }
  } catch {
    error = "unavailable";
  }

  return (
    <SiteShell>
      <section className="relative h-[42vh] min-h-[280px] max-h-[420px] overflow-hidden bg-ink">
        <Image
          src="/campaign/heritage-logo.jpg"
          alt="Logo FAUCONOIR sur la poitrine"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1400px] px-4 pb-10 sm:px-8">
            <h1 className="text-4xl font-medium tracking-[0.1em] text-white uppercase sm:text-5xl">
              Boutique
            </h1>
            <p className="mt-3 max-w-md text-sm text-white/75">
              Des pièces pensées pour la discipline — héritage Dozo, attitude
              contemporaine.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-8 sm:py-14">
        <Suspense
          fallback={<div className="mb-10 h-28 animate-pulse bg-bg-soft" />}
        >
          <BoutiqueToolbar
            total={products.length}
            categories={categories}
            activeCategory={categorySlug}
          />
        </Suspense>

        <div className="mt-10">
          {error ? (
            <p className="py-20 text-center text-sm text-danger">
              Catalogue momentanément indisponible.
            </p>
          ) : products.length === 0 ? (
            <p className="py-20 text-center text-sm text-muted">
              Aucun article trouvé
              {query ? ` pour « ${query} »` : ""}.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
    </SiteShell>
  );
}
