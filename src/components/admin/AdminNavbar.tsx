"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminNavbar() {
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Store password in session storage (simple approach)
    sessionStorage.setItem("adminPassword", password);
    setIsLoggedIn(true);
    setPassword("");
  };

  if (!isLoggedIn && typeof window !== "undefined") {
    const stored = sessionStorage.getItem("adminPassword");
    if (stored) {
      // Already logged in from session
      return <AdminNavbarContent />;
    }

    return (
      <form onSubmit={handleLogin} className="p-4 bg-gray-900 text-white flex gap-2">
        <input
          type="password"
          placeholder="Mot de passe admin"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="px-3 py-2 rounded text-black"
          required
        />
        <button type="submit" className="bg-sage px-4 py-2 rounded">
          Connexion
        </button>
      </form>
    );
  }

  return <AdminNavbarContent />;
}

function AdminNavbarContent() {
  const handleLogout = () => {
    sessionStorage.removeItem("adminPassword");
    window.location.reload();
  };

  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🔐 Admin Panel</h1>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="hover:text-sage">
            Dashboard
          </Link>
          <Link href="/admin/produits" className="hover:text-sage">
            Produits
          </Link>
          <Link href="/admin/commandes" className="hover:text-sage">
            Commandes
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
}
