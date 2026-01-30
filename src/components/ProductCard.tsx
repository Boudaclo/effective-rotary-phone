import React from "react";

type Props = {
  name: string;
  price: number;
  currency: string;
  image?: string;
  slug: string;
};

import { motion } from 'framer-motion';
import { useCart } from '@/lib/cart';

export default function ProductCard({ name, price, currency, image, slug }: Props) {
  const priceDisplay = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: currency || 'XOF' }).format(price / 100);
  const { add } = useCart();

  return (
    <motion.div whileHover={{ scale: 1.02 }} className="border rounded-md overflow-hidden shadow-sm hover:shadow-subtle transition">
      <a href={`/products/${slug}`} className="block">
        <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={name} className="object-cover h-full w-full transition-transform duration-300 hover:scale-105" />
          ) : (
            <div className="text-gray-400">Image</div>
          )}
        </div>
      </a>
      <div className="p-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-medium">{name}</h3>
          <p className="text-sm text-anthracite mt-1">{priceDisplay}</p>
        </div>
        <div className="flex flex-col items-end">
          <button onClick={() => add({ id: slug, name, price, currency, quantity: 1, image })} className="bg-sage text-white px-3 py-2 rounded text-sm hover:opacity-90">Ajouter</button>
        </div>
      </div>
    </motion.div>
  );
}