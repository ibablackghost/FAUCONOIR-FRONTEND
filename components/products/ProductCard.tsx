"use client";

import { Loader2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { useCart } from "@/components/cart/CartProvider";
import {
  decodeHtmlEntities,
  formatWooPrice,
  stripHtml,
} from "@/lib/woocommerce/format";
import {
  PRODUCT_IMAGE_CARD_CLASS,
  pickCardImages,
} from "@/lib/woocommerce/product-images";
import type { WooProduct } from "@/lib/woocommerce/types";

type ProductCardProps = {
  product: WooProduct;
  index?: number;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [pending, setPending] = useState(false);
  const { main: image, hover: hoverImage } = pickCardImages(product.images);
  const name = decodeHtmlEntities(product.name);
  const price = formatWooPrice(product.prices);
  const subtitle = stripHtml(
    product.short_description || product.description,
  );
  const canBuy = product.is_purchasable && product.is_in_stock;

  async function onAdd(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    if (!canBuy || pending) return;
    setPending(true);
    try {
      await addItem(product.id, 1);
    } finally {
      setPending(false);
    }
  }

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/produit/${product.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[3/4] overflow-hidden bg-white">
          {image?.src ? (
            <>
              <Image
                src={image.src}
                alt={image.alt || name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className={`${PRODUCT_IMAGE_CARD_CLASS} transition duration-700 ${
                  hoverImage?.src
                    ? "opacity-100 group-hover:opacity-0"
                    : "group-hover:scale-[1.03]"
                }`}
              />
              {hoverImage?.src ? (
                <Image
                  src={hoverImage.src}
                  alt={hoverImage.alt || name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={`${PRODUCT_IMAGE_CARD_CLASS} opacity-0 transition duration-700 group-hover:opacity-100`}
                />
              ) : null}
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
              Pas d&apos;image
            </div>
          )}

          {!product.is_in_stock ? (
            <span className="absolute top-3 left-3 bg-ink px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-white uppercase">
              Épuisé
            </span>
          ) : null}

          <div className="absolute inset-x-0 bottom-0 p-1 opacity-0 transition duration-300 group-hover:opacity-100 max-sm:opacity-100 sm:p-1.5">
            <button
              type="button"
              disabled={!canBuy || pending}
              onClick={onAdd}
              aria-label={
                pending
                  ? "Ajout en cours"
                  : canBuy
                    ? "Ajouter au panier"
                    : "Indisponible"
              }
              className="flex w-full items-center justify-center bg-ink py-1 text-white transition hover:bg-[#c4a574] hover:text-ink disabled:cursor-not-allowed disabled:bg-ink/40 sm:py-1.5"
            >
              {pending ? (
                <Loader2 className="h-3 w-3 animate-spin sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
              ) : (
                <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-1 flex-col gap-1.5 px-0.5">
          <h3 className="text-[12px] leading-snug font-medium tracking-[0.08em] text-ink uppercase sm:text-[13px]">
            {name}
          </h3>
          {subtitle ? (
            <p className="line-clamp-1 text-[12px] text-muted">{subtitle}</p>
          ) : null}
          <p className="mt-auto pt-1 text-[13px] font-medium tracking-wide text-ink tabular-nums">
            {price}
          </p>
        </div>
      </Link>
    </article>
  );
}
