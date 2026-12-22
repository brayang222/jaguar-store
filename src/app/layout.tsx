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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ViewTransitions>
      <html lang="es" className={`${barlow.variable} ${bungee.variable} antialiased`}>
        <body className="min-h-dvh bg-[#0A0A0A] font-body font-medium text-white">{children}</body>
      </html>
    </ViewTransitions>
  );
}
