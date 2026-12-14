import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/221782959857";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire sur WhatsApp au +221 78 295 98 57"
      className="fixed right-4 bottom-4 z-40 h-14 w-14 overflow-hidden rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <Image
        src="/brand/round-whatsapp-logo-isolated-white-background_469489-900.avif"
        alt=""
        width={112}
        height={112}
        className="h-full w-full object-cover"
      />
    </a>
  );
}
