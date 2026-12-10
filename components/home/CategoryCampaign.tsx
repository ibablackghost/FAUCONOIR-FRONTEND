import Image from "next/image";
import Link from "next/link";

const BLOCKS = [
  {
    href: "/boutique",
    label: "Découvrir l'ensemble FAUCONOIR",
    image: "/campaign/discipline-homme.jpg",
    alt: "Jogger FAUCONOIR, lettrage vertical",
    objectPosition: "object-[center_55%]",
  },
  {
    href: "/#heritage",
    label: "Notre histoire FAUCONOIR",
    image: "/campaign/heritage-logo.jpg",
    alt: "Logo FAUCONOIR, shooting studio",
    objectPosition: "object-[center_40%]",
  },
];

export function CategoryCampaign() {
  return (
    <section className="mx-auto grid max-w-[1400px] md:grid-cols-2">
      {BLOCKS.map((block) => (
        <Link
          key={block.href}
          href={block.href}
          aria-label={block.label}
          className="group relative block min-h-[520px] overflow-hidden bg-bg-soft"
        >
          <Image
            src={block.image}
            alt={block.alt}
            fill
            sizes="50vw"
            className={`object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04] ${block.objectPosition}`}
          />
          <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
        </Link>
      ))}
    </section>
  );
}
