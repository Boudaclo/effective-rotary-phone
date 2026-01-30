"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type CartItem = { id: string; name: string; price: number; currency: string; quantity: number; image?: string };

type CartContextType = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export const CartProvider = ({ children }: { children?: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const s = localStorage.getItem("cart");
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });
  const [openState, setOpenState] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const add = (item: CartItem) => {
    setItems((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p));
      return [...prev, item];
    });
    setOpenState(true);
  };

  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));
  const clear = () => setItems([]);
  const open = () => setOpenState(true);
  const close = () => setOpenState(false);

  return (
    <CartContext.Provider value={{ items, add, remove, clear, open, close, isOpen: openState }}>
      {children}
      <div id="__cart-root" />
    </CartContext.Provider>
  );
};