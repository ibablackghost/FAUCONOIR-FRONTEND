import Image from "next/image";
import Link from "next/link";

const HERITAGE_LOGO_SRC = "/campaign/heritage-logo.jpg";

export function HeritageStory() {
  return (
    <section id="heritage" className="bg-ink text-white">
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-2">
        <div className="relative min-h-[min(520px,85vw)] overflow-hidden border-b border-white/10 lg:min-h-[640px] lg:border-b-0 lg:border-r">
          <Image
            src={HERITAGE_LOGO_SRC}
            alt="Logo FAUCONOIR sur la poitrine"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[center_40%]"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink/92 via-ink/45 to-ink/15" />
          <div className="relative z-20 flex h-full min-h-[min(520px,85vw)] flex-col justify-end p-8 sm:p-12 lg:min-h-[640px] lg:p-16">
            <h2 className="max-w-md text-3xl font-medium leading-tight tracking-wide uppercase sm:text-4xl">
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
            FAUCON|OIR est né pour ceux qui ont connu la frustration, la
            tristesse, la douleur, mais qui n&apos;ont pas sombré. Pour ceux qui
            s&apos;en sont servis pour devenir plus forts.
          </p>
          <p className="text-sm font-medium tracking-[0.08em] text-[#c4a574] uppercase">
            FAUCONOIR est une identité. Et elle est en chacun de nous.
          </p>
          <Link
            href="/boutique"
            className="mt-2 inline-flex w-fit items-center border border-[#c4a574] bg-[#c4a574] px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] text-ink uppercase outline-none transition hover:bg-transparent hover:text-[#c4a574] focus-visible:ring-2 focus-visible:ring-[#c4a574] focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Précommander
          </Link>
        </div>
      </div>
    </section>
  );
}