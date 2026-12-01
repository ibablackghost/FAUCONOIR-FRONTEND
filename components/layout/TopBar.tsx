"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Sénégal · Mali · Côte d'Ivoire",
  "Une culture. Un héritage. — FAUCONOIR",
  "Inspiré du faucon. Forgé par l'héritage Dozo.",
];

export function TopBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative z-[60] border-b border-black/5 bg-white text-ink">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-center px-4">
        <p
          key={index}
          className="topbar-msg truncate text-center text-[9px] font-medium tracking-[0.14em] text-ink uppercase sm:text-[11px] sm:tracking-[0.16em]"
        >
          {MESSAGES[index]}
        </p>
      </div>
    </div>
  );
}
