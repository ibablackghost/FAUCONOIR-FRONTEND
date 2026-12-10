type CountryFlagProps = {
  code: "SN" | "CI" | "ML";
  className?: string;
  size?: number;
};

const FLAGS = {
  SN: { src: "/brand/flag-sn.svg", alt: "Sénégal" },
  CI: { src: "/brand/flag-ci.svg", alt: "Côte d'Ivoire" },
  ML: { src: "/brand/flag-ml.svg", alt: "Mali" },
} as const;

export function CountryFlag({
  code,
  className = "",
  size = 20,
}: CountryFlagProps) {
  const flag = FLAGS[code];
  const height = Math.round(size * (2 / 3));

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={flag.src}
      alt={flag.alt}
      width={size}
      height={height}
      className={`inline-block rounded-[2px] border border-black/10 object-cover ${className}`}
      draggable={false}
    />
  );
}