import Image from "next/image";

type BrandLoaderProps = {
  fullScreen?: boolean;
  label?: string;
  className?: string;
};

export function BrandLoader({
  fullScreen = false,
  label = "Chargement",
  className = "",
}: BrandLoaderProps) {
  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-5 ${className}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="brand-loader-logo">
        <Image
          src="/brand/logo-on-light.png"
          alt="FAUCONOIR"
          width={160}
          height={66}
          priority
          className="h-12 w-auto object-contain sm:h-14"
        />
      </div>
      <span className="brand-loader-bar" aria-hidden />
      <span className="sr-only">{label}</span>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
        {content}
      </div>
    );
  }

  return content;
}
