import Link from "next/link";

export function HeritageStory() {
  return (
    <section id="heritage" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden border-b border-white/10 lg:min-h-full lg:border-b-0 lg:border-r">
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 30 L15 0 L30 30 L15 60 Z M30 30 L45 0 L60 30 L45 60 Z' fill='none' stroke='%23c4a574' stroke-width='1'/%3E%3C/svg%3E\")",
              backgroundSize: "60px 60px",
            }}
          />
          <div className="relative flex h-full flex-col justify-end p-8 sm:p-12 lg:p-16">
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#c4a574] uppercase">
              Sénégal · Mali · Côte d&apos;Ivoire
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-wide uppercase sm:text-4xl">
              Une culture.
              <br />
              Un héritage.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
              Inspiré par l&apos;un des plus grands rapaces. Forgé par
              l&apos;héritage des chasseurs Dozo.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-8 p-8 sm:p-12 lg:p-16">
          <p className="text-[15px] leading-relaxed text-white/85 sm:text-base">
            Le faucon chasse dans le ciel, le Dozo chasse sur terre. Tous deux
            savent attendre, observer, puis frapper au bon moment. Sans bruit,
            sans précipitation : avec patience et maîtrise.
          </p>
          <p className="text-[15px] leading-relaxed text-white/85 sm:text-base">
            FAUCON|OIR est né pour ceux qui ont connu la frustration, la
            tristesse, la douleur, mais qui n&apos;ont pas sombré. Pour ceux qui
            s&apos;en sont servis pour devenir plus forts.
          </p>
          <p className="text-[15px] leading-relaxed text-white/85 sm:text-base">
            On encaisse. Pas de réaction. On ne fait que monter, jusqu&apos;à ne
            plus rien entendre ni ressentir des ondes négatives.
          </p>
          <p className="text-sm font-medium tracking-[0.08em] text-[#c4a574] uppercase">
            FAUCONOIR est une identité. Et elle est en chacun de nous.
          </p>
          <Link
            href="/boutique"
            className="mt-2 inline-flex w-fit items-center border border-[#c4a574] bg-[#c4a574] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-ink uppercase transition hover:bg-transparent hover:text-[#c4a574]"
          >
            Porter l&apos;héritage
          </Link>
        </div>
      </div>
    </section>
  );
}
