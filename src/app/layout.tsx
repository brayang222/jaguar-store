import type { Metadata, Viewport } from "next";
import { Barlow, Bungee } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-barlow", display: "swap" });
const bungee = Bungee({ subsets: ["latin"], weight: "400", variable: "--font-bungee", display: "swap" });

export const metadata: Metadata = {
  title: "Jaguar · Tu descuento sorpresa",
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#0A0A0A" };

// Escala de las pantallas (.lienzo). clientHeight es el alto con las barras del navegador visibles,
// así no salta al ocultarse. Va en <head> para aplicarse antes de pintar.
const ESCALA = `(function(){function f(){var d=document.documentElement;d.style.setProperty("--escala",Math.min(1,Math.max(.65,d.clientHeight/844)))}f();addEventListener("resize",f)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ViewTransitions>
      <html lang="es" className={`${barlow.variable} ${bungee.variable} antialiased`} suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: ESCALA }} />
        </head>
        <body className="min-h-dvh bg-[#0A0A0A] font-body font-medium text-white">{children}</body>
      </html>
    </ViewTransitions>
  );
}
