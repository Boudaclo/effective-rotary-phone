"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CURRENCIES = ["XOF", "EUR", "USD"];

export default function NouveauProduitPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    currency: "XOF",
    inStock: "10",
    imageUrl: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const password = sessionStorage.getItem("adminPassword");
      const response = await fetch("/api/admin/produits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password || ""
        },
        body: JSON.stringify({
          name: formData.name,
          slug: formData.slug,
          description: formData.description,
          price: Math.round(parseFloat(formData.price) * 100),
          currency: formData.currency,
          inStock: parseInt(formData.inStock),
          images: formData.imageUrl ? [formData.imageUrl] : []
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Erreur lors de la création");
      }

      router.push("/admin/produits");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-title mb-8">Créer un nouveau produit</h1>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow max-w-2xl">
        {error && <div className="mb-6 p-4 bg-red-100 text-red-800 rounded">{error}</div>}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Nom *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Ex: Sac en cuir"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Slug *</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Ex: sac-en-cuir"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
              rows={4}
              placeholder="Description du produit..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Prix (XOF) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Ex: 250000"
                step="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Devise</label>
              <select
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Stock *</label>
            <input
              type="number"
              name="inStock"
              value={formData.inStock}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Ex: 10"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">URL Image (Cloudinary)</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="https://res.cloudinary.com/..."
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-sage text-white px-6 py-3 rounded hover:opacity-90 disabled:opacity-50"
            >
              {isLoading ? "Création..." : "Créer le produit"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-gray-300 px-6 py-3 rounded hover:bg-gray-400"
            >
              Annuler
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
