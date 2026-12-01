"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const HERO_IMAGE = "/campaign/hero-homme.jpg";

type HeroProps = {
  href?: string;
};

export function Hero({ href = "/boutique" }: HeroProps) {
  return (
    <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-black">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={HERO_IMAGE}
          alt="Homme portant l'ensemble tunique FAUCONOIR"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end px-4 pb-20 text-center text-white sm:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[11px] font-medium tracking-[0.28em] text-[#c4a574] uppercase"
        >
          Sénégal · Mali · Côte d&apos;Ivoire
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.65, ease: "easeOut" }}
          className="mt-5 max-w-5xl text-[clamp(2.4rem,7vw,5rem)] font-medium leading-[0.98] tracking-[0.06em] uppercase"
        >
          Une culture.
          <br />
          Un héritage.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22, duration: 0.55 }}
          className="mt-6 max-w-lg text-sm font-light leading-relaxed text-white/88 sm:text-[15px]"
        >
          L&apos;ensemble FAUCONOIR : pensé pour ceux qui s&apos;entraînent avec
          discipline. Inspiré du faucon. Forgé par l&apos;héritage Dozo.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5 }}
          className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-8"
        >
          <Link
            href={href}
            className="border border-[#c4a574] bg-[#c4a574] px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] text-ink uppercase transition hover:bg-transparent hover:text-[#c4a574]"
          >
            Découvrir la collection
          </Link>
          <Link
            href="/#heritage"
            className="hb-link text-[11px] tracking-[0.2em] uppercase"
          >
            Notre histoire
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
