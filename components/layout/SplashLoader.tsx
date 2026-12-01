"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const KEY = "fauconoir_splash_done";

/** Fond blanc + logo noir — uniquement à la première entrée de la session. */
export function SplashLoader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      // ignore
    }

    setShow(true);
    const t = window.setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        // ignore
      }
    }, 1200);

    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-white"
      role="status"
      aria-live="polite"
      aria-label="Chargement FAUCONOIR"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="brand-loader-logo">
          <Image
            src="/brand/logo-on-light.png"
            alt="FAUCONOIR"
            width={180}
            height={74}
            priority
            className="h-14 w-auto object-contain sm:h-16"
          />
        </div>
        <span className="brand-loader-bar" aria-hidden />
      </div>
    </div>
  );
}
