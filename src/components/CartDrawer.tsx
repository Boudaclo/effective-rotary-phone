"use client";

import { useCart } from "@/lib/cart";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";

export default function CartDrawer() {
  const { items, remove, clear, isOpen, close } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: 400 }}
          animate={{ x: 0 }}
          exit={{ x: 400 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 p-6 overflow-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Votre panier</h3>
            <button onClick={close} className="text-gray-500">Fermer</button>
          </div>

          {items.length === 0 ? (
            <div className="text-center text-gray-500 mt-12">Votre panier est vide</div>
          ) : (
            <div className="space-y-4">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-4">
                  <img src={it.image} className="w-16 h-16 object-cover rounded" alt={it.name} />
                  <div className="flex-1">
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-gray-500">{it.quantity} × {formatPrice(it.price, it.currency)}</div>
                  </div>
                  <div>
                    <button className="text-red-600" onClick={() => remove(it.id)}>Supprimer</button>
                  </div>
                </div>
              ))}

              <div className="border-t pt-4">
                <div className="flex justify-between font-semibold">Total <span>{formatPrice(items.reduce((s, i) => s + i.price * i.quantity, 0), items[0]?.currency || 'XOF')}</span></div>
                <div className="mt-4 flex gap-3">
                  <button className="bg-anthracite text-white px-4 py-2 rounded" onClick={() => alert('Paiement simulé')}>Checkout</button>
                  <button className="border px-4 py-2 rounded" onClick={clear}>Vider</button>
                </div>
              </div>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function formatPrice(value: number, currency = 'XOF') {
  try { return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: mapCurrency(currency) }).format(value/100); } catch { return (value/100).toFixed(2) + ' ' + currency; }
}

function mapCurrency(currency: string){
  if (currency === 'XOF') return 'XOF';
  return currency;
}