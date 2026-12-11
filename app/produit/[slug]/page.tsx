import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { ProductBuyBox } from "@/components/products/ProductBuyBox";
import { ProductGallery } from "@/components/products/ProductGallery";
import {
  decodeHtmlEntities,
  formatWooPrice,
  stripHtml,
} from "@/lib/woocommerce/format";
import { getProductBySlug, getProductsByIds } from "@/lib/woocommerce/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const name = decodeHtmlEntities(product.name);
  const short = stripHtml(product.short_description);
  const description = stripHtml(product.description);
  const price = formatWooPrice(product.prices);
  const category = product.categories[0]?.name;
  const canBuy = product.is_purchasable && product.is_in_stock;
  const longCopy =
    description && description !== short ? description : null;
  const variationProducts = await getProductsByIds(
    (product.variations ?? []).map((variation) => variation.id),
  );
  const sizes = (product.variations ?? []).map((variation) => {
    const details = variationProducts.find((item) => item.id === variation.id);
    const label = variation.attributes.map((attribute) => attribute.value).join(" / ");
    return {
      id: variation.id,
      label: label || details?.name || String(variation.id),
      price: details ? formatWooPrice(details.prices) : price,
      inStock: details?.is_in_stock ?? false,
      purchasable: details?.is_purchasable ?? false,
    };
  });

  return (
    <SiteShell>
      <div className="border-b border-line bg-bg">
        <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-4 py-3 text-[11px] tracking-[0.12em] text-muted uppercase sm:px-8">
          <Link href="/" className="transition hover:text-ink">
            Accueil
          </Link>
          <span aria-hidden>/</span>
          <Link href="/boutique" className="transition hover:text-ink">
            Boutique
          </Link>
          <span aria-hidden>/</span>
          <span className="truncate text-ink">{name}</span>
        </div>
      </div>

      <section className="mx-auto grid max-w-[1400px] gap-10 px-4 py-8 sm:px-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14 lg:py-12">
        <ProductGallery images={product.images} name={name} />

        <div className="flex flex-col lg:sticky lg:top-28 lg:self-start lg:pt-2">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#a88955] uppercase">
            {category ? `${category} · ` : ""}
            Collection FAUCONOIR
          </p>

          <h1 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-medium leading-[1.05] tracking-[0.06em] text-ink uppercase">
            {name}
          </h1>

          {short ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">{short}</p>
          ) : null}

          <div className="mt-8">
            <ProductBuyBox
              productId={product.id}
              price={price}
              inStock={product.is_in_stock}
              disabled={!canBuy}
              sizes={sizes}
            />
          </div>

          {longCopy ? (
            <p className="mt-10 border-t border-line pt-8 text-sm leading-relaxed text-muted">
              {longCopy}
            </p>
          ) : null}
        </div>
      </section>
    </SiteShell>
  );
}
