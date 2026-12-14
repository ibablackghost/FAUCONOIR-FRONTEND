import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { SplashLoader } from "@/components/layout/SplashLoader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FAUCONOIR | Une culture. Un héritage.",
  description:
    "FAUCONOIR — inspiré du faucon, forgé par l'héritage Dozo. Sénégal, Mali, Côte d'Ivoire. Tenues pour ceux qui s'entraînent avec discipline.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jost.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg font-sans text-ink">
        <CartProvider>
          <SplashLoader />
          {children}
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
