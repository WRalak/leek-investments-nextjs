import type { Metadata, Viewport } from "next";
import "@fontsource/felipa/400.css";
import "@fontsource-variable/manrope";
import "./globals.css";


const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Leek Investments Ltd — Petroleum Wholesale & Export",
  description:
    "EPRA-licensed wholesaler and exporter of petroleum products — diesel, petrol, kerosene and lubricants — supplying businesses in Kenya and buyers across East Africa from the port of Mombasa.",
  keywords: ["petroleum wholesale Kenya", "fuel export Mombasa", "diesel supplier Kenya", "bulk fuel East Africa", "marine bunkering Mombasa", "Leek Investments"],
  openGraph: {
    title: "Leek Investments Ltd — Petroleum Wholesale & Export",
    description: "Bulk fuels and lubricants for businesses at home and buyers across borders, from Africa's eastern gateway port.",
    images: ["/img/hero.webp"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#061a1f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/img/hero.webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
