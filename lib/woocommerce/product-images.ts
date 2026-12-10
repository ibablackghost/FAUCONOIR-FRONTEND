import type { WooProductImage } from "@/lib/woocommerce/types";

/** Images pour la grille boutique : vue principale + 2e vue plein pied si dispo. */
export function pickCardImages(images: WooProductImage[]) {
  if (!images.length) {
    return { main: null, hover: null };
  }

  const main = images[0];
  // 2e miniature Woo = souvent gros plan ; on ne survole que sur une 2e vue plein pied (index 2+).
  const hover = images.length >= 3 ? images[2] : null;

  if (!hover || hover.id === main.id) {
    return { main, hover: null };
  }

  return { main, hover };
}

export function galleryThumbSrc(image: WooProductImage) {
  return image.thumbnail?.trim() || image.src;
}

/** Cartes boutique — plein pied, léger zoom pour fond studio continu. */
export const PRODUCT_IMAGE_CARD_CLASS =
  "min-h-full min-w-full object-cover object-[center_18%] scale-[1.05]";

/** Fiche produit — zoom un peu plus fort sur les gros plans (bords fichier Woo). */
export function productGalleryImageClass(activeIndex: number) {
  const fullBody = activeIndex === 0 || activeIndex === 2;
  return fullBody
    ? "min-h-full min-w-full object-cover object-[center_18%] scale-[1.08]"
    : "min-h-full min-w-full object-cover object-center scale-[1.16]";
}