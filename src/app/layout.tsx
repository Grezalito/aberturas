import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Aberturas de Aluminio a Medida | Fábrica y Tienda",
  description:
    "Fábrica de aberturas de aluminio a medida. Líneas Herrero, Modena y A30 New. Cotizá tu proyecto online y recibí tu presupuesto en 15 minutos por WhatsApp.",
  keywords: [
    "aberturas de aluminio",
    "ventanas de aluminio",
    "puertas de aluminio",
    "cotizador aberturas",
    "fábrica aberturas",
    "herrero",
    "modena",
    "a30",
  ],
  openGraph: {
    title: "Aberturas de Aluminio a Medida | Fábrica y Tienda",
    description:
      "Cotizá tus aberturas de aluminio online. Presupuesto en 15 minutos.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
