"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const CURRENCIES = ["XOF", "EUR", "USD"];

export default function EditProduitPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [product, setProduct] = useState<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: "",
    currency: "XOF",
    inStock: "0",
    imageUrl: ""
  });

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await fetch(`/api/admin/produits/${params.id}`);
        if (!response.ok) throw new Error("Produit non trouvé");
        
        const data = await response.json();
        setProduct(data);
        setFormData({
          name: data.name,
          slug: data.slug,
          description: data.description,
          price: (data.price / 100).toString(),
          currency: data.currency,
          inStock: data.inStock.toString(),
          imageUrl: data.images?.[0] || ""
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur au chargement");
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [params.id]);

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
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": password || ""
        },
        body: JSON.stringify({
          id: params.id,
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
        throw new Error(data.error || "Erreur lors de la mise à jour");
      }

      router.push("/admin/produits");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;

    try {
      const password = sessionStorage.getItem("adminPassword");
      const response = await fetch(`/api/admin/produits?id=${params.id}`, {
        method: "DELETE",
        headers: {
          "x-admin-password": password || ""
        }
      });

      if (!response.ok) throw new Error("Erreur lors de la suppression");

      router.push("/admin/produits");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression");
    }
  };

  if (isLoading) {
    return <div className="text-center py-8">Chargement...</div>;
  }

  if (!product) {
    return <div className="text-red-600">Produit non trouvé</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-title mb-8">Éditer le produit</h1>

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
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Prix *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg"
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
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">URL Image</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-sage text-white px-6 py-3 rounded hover:opacity-90 disabled:opacity-50"
            >
              {isLoading ? "Mise à jour..." : "Mettre à jour"}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700"
            >
              Supprimer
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
