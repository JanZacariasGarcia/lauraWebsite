import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laura Cosgrave — Portfolio 2026",
  description:
    "Laura Cosgrave — NCAD Applied Art, Ceramics and Glass and Visual Culture. Portfolio 2026: Material Familiarity — Beached Assemblage, Mollusk, Reflecting Through Rose-Coloured Glasses, Exhibiting.",
  openGraph: {
    title: "Laura Cosgrave — Portfolio 2026",
    description:
      "Ceramics and glass artist based in Ireland. Material Familiarity 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream text-brown antialiased">{children}</body>
    </html>
  );
}
