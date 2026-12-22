import type { Metadata } from "next";

export const metadata: Metadata = { title: "Jaguar · Panel", robots: { index: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <main className="mx-auto w-full max-w-6xl px-4 py-6 text-white sm:px-6">{children}</main>;
}
