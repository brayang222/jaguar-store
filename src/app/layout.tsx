import type { Metadata } from "next";
import { ViewTransitions } from "next-view-transitions";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaguar · Tu descuento sorpresa",
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ViewTransitions>
      <html lang="es" className="h-full antialiased">
        <body className="flex min-h-full flex-col bg-black p-5 text-zinc-900">{children}</body>
      </html>
    </ViewTransitions>
  );
}
