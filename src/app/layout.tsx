import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AgriMboa — Du Champ a la Ville",
  description:
    "Plateforme AgriTech camerounaise connectant producteurs, acheteurs, transporteurs et la diaspora mondiale.",
  openGraph: {
    title: "AgriMboa — Du Champ a la Ville",
    description:
      "La plateforme qui revolutionne la chaine de valeur agricole au Cameroun.",
    type: "website",
    locale: "fr_CM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
