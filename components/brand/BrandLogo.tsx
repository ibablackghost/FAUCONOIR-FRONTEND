import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "light",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const src =
    variant === "dark"
      ? "/brand/logo-on-light.png"
      : "/brand/logo-on-dark.png";

  return (
    <Link
      href="/"
      aria-label="FAUCONOIR — Accueil"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src={src}
        alt="FAUCONOIR"
        width={220}
        height={90}
        priority={priority}
        className="h-11 w-auto object-contain object-left sm:h-12"
      />
    </Link>
  );
}
