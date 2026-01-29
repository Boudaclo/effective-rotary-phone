import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-ivory border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <span className="font-title text-2xl text-anthracite">Maison Luxe</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/products" className="text-anthracite">Produits</Link>
          <Link href="/cart" className="text-anthracite">Panier</Link>
        </div>
      </div>
    </nav>
  );
}