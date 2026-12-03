import Link from "next/link";

export function BrandStatement() {
  return (
    <section className="border-t border-black/5 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[900px] px-4 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#c4a574] uppercase">
          Dozo · Afrique de l&apos;Ouest
        </p>
        <h2 className="mt-6 text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[0.08em] text-ink uppercase">
          Patience.
          <br />
          Maîtrise.
        </h2>
        <Link
          href="/boutique"
          className="mt-10 inline-flex border border-ink bg-ink px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition hover:bg-transparent hover:text-ink"
        >
          Explorer la boutique
        </Link>
      </div>
    </section>
  );
}
