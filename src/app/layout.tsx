import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Maison Luxe",
  description: "Boutique d'articles de luxe"
};

import { CartProvider } from "@/lib/cart";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-ivory text-anthracite font-body">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <CartProvider />
      </body>
    </html>
  );
}