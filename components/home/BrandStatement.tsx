import Link from "next/link";

export function BrandStatement() {
  return (
    <section className="border-y border-line bg-bg">
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-4 py-20 text-center sm:px-8 sm:py-28">
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#a87a2e] uppercase">
          Dozo · Afrique de l&apos;Ouest
        </p>
        <h2 className="mt-5 text-3xl font-medium leading-tight tracking-wide text-ink uppercase sm:text-5xl">
          Patience.
          <br />
          Maîtrise.
        </h2>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
          Le faucon dans le ciel, le Dozo sur terre : attendre, observer, puis
          agir. FAUCONOIR habille ceux qui transforment l&apos;épreuve en force.
        </p>
        <Link href="/boutique" className="hb-btn mt-10">
          Explorer la boutique
        </Link>
      </div>
    </section>
  );
}
