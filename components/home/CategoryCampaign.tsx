import Image from "next/image";
import Link from "next/link";

const BLOCKS = [
  {
    href: "/boutique",
    title: "Discipline",
    subtitle: "L'ensemble FAUCONOIR",
    image: "/campaign/discipline-homme.jpg",
    alt: "Homme portant la tunique et le jogger FAUCONOIR",
    tone: "light" as const,
  },
  {
    href: "/#heritage",
    title: "Héritage",
    subtitle: "Dozo · Afrique de l'Ouest",
    image: "/campaign/heritage-homme.jpg",
    alt: "Homme portant la tunique FAUCONOIR",
    tone: "dark" as const,
  },
];

export function CategoryCampaign() {
  return (
    <section className="mx-auto grid max-w-[1400px] md:grid-cols-2">
      {BLOCKS.map((block) => (
        <Link
          key={block.title}
          href={block.href}
          className="group relative block min-h-[520px] overflow-hidden bg-bg-soft"
        >
          <Image
            src={block.image}
            alt={block.alt}
            fill
            sizes="50vw"
            className="object-cover object-top transition duration-[900ms] ease-out group-hover:scale-[1.04]"
          />
          <div
            className={`absolute inset-0 ${
              block.tone === "dark"
                ? "bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                : "bg-gradient-to-t from-black/55 via-transparent to-transparent"
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase opacity-80">
              {block.subtitle}
            </p>
            <p className="mt-2 text-3xl font-medium tracking-[0.08em] uppercase sm:text-4xl">
              {block.title}
            </p>
            <p className="mt-4 text-[11px] font-medium tracking-[0.18em] uppercase underline underline-offset-4 opacity-0 transition duration-300 group-hover:opacity-100">
              Découvrir
            </p>
          </div>
        </Link>
      ))}
    </section>
  );
}
