import type { Metadata, Viewport } from "next";
import { Poiret_One } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const poiret = Poiret_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poiret",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mahayogaubud.com"),
  title: "Mahayoga Ubud Villa, Spa & Resto",
  description:
    "Private-pool villas, a Balinese spa and Keenandra Eatery & Coffee on Jalan Sri Wedari, Ubud. Book direct for the best rate.",
  alternates: { canonical: "/" },
  icons: { icon: "/images/brand/logo-gold.png" },
  openGraph: {
    title: "Mahayoga Ubud Villa, Spa & Resto",
    description: "Private-pool villas, Balinese spa and eatery in Ubud, Bali.",
    images: ["/images/villa/premier.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#895129",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poiret.variable}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
