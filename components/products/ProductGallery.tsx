"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { productGalleryImageClass } from "@/lib/woocommerce/product-images";
import type { WooProductImage } from "@/lib/woocommerce/types";

type ProductGalleryProps = {
  images: WooProductImage[];
  name: string;
};

const frameClass = "bg-white";

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, images.length - 1));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    setActive(clamped);
  }, [images.length]);

  const onScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth <= 0) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActive((prev) => (prev === index ? prev : index));
  }, []);

  if (!images.length) {
    return (
      <div
        className={`flex aspect-[3/4] items-center justify-center ${frameClass} text-sm text-muted`}
      >
        Pas d&apos;image
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className={`relative overflow-hidden ${frameClass}`}>
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="flex aspect-[3/4] touch-pan-x snap-x snap-mandatory overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-roledescription="carousel"
          aria-label={`Photos de ${name}`}
        >
          {images.map((image, index) => (
            <div
              key={image.id}
              className="relative h-full w-full shrink-0 snap-center snap-always"
              aria-hidden={index !== active}
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt || `${name} — vue ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  draggable={false}
                  className={productGalleryImageClass(index)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {images.length > 1 ? (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Navigation des photos"
        >
          {images.map((image, index) => {
            const selected = index === active;
            return (
              <button
                key={image.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Photo ${index + 1} sur ${images.length}`}
                onClick={() => scrollToIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  selected
                    ? "w-6 bg-ink"
                    : "w-2 bg-line hover:bg-muted"
                }`}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}