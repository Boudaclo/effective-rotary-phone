import Link from "next/link";

import { useCart } from '@/lib/cart';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { open, items } = useCart();
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <>
      <nav className="bg-ivory border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <span className="font-title text-2xl text-anthracite">Maison Luxe</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/products" className="text-anthracite">Produits</Link>
            <button onClick={open} className="relative">
              <span className="text-anthracite">🛒</span>
              {count > 0 && <span className="absolute -top-2 -right-3 bg-sage text-white rounded-full px-2 text-xs">{count}</span>}
            </button>
          </div>
        </div>
      </nav>
      <CartDrawer />
    </>
  );
}