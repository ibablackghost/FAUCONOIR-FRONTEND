"use client";

import Image from "next/image";
import { useState } from "react";
import type { WooProductImage } from "@/lib/woocommerce/types";

type ProductGalleryProps = {
  images: WooProductImage[];
  name: string;
};

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!images.length) {
    return (
      <div className="flex aspect-[3/4] items-center justify-center bg-bg-soft text-sm text-muted">
        Pas d&apos;image
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      <div className="relative aspect-[3/4] flex-1 overflow-hidden bg-[#ececec]">
        {current?.src ? (
          <Image
            key={current.id}
            src={current.src}
            alt={current.alt || name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-contain p-4 sm:p-8"
          />
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto lg:w-20 lg:flex-col lg:overflow-visible">
          {images.map((image, index) => {
            const selected = index === active;
            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Vue ${index + 1}`}
                aria-pressed={selected}
                className={`relative aspect-square w-20 shrink-0 overflow-hidden bg-[#ececec] transition lg:w-full ${
                  selected
                    ? "ring-1 ring-ink ring-offset-2"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt || `${name} — vue ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
