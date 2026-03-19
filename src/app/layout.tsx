import type { Metadata } from "next";
import { lora, raleway, caveat, cinzelDecorative } from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Estresso Cafe | Tu reset espiritual",
    template: "%s | Estresso Cafe",
  },
  description:
    "Cafe de especialidad en Guadalajara. Estresso nace de estres + espresso: convertimos cada taza en un ritual de felicidad.",
  keywords: [
    "cafe de especialidad",
    "Guadalajara",
    "cafe artesanal",
    "Estresso",
    "cafe Providencia",
  ],
  openGraph: {
    title: "Estresso Cafe | Tu reset espiritual",
    description:
      "Cafe de especialidad en Guadalajara. Cada taza es un ritual de felicidad.",
    url: "https://www.estressocafe.com",
    siteName: "Estresso Cafe",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${lora.variable} ${raleway.variable} ${caveat.variable} ${cinzelDecorative.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
