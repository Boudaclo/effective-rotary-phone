import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CommandesPage() {
  const commandes = await prisma.order.findMany({
    include: { items: true, user: true },
    orderBy: { createdAt: "desc" }
  });

  const statusLabels: Record<string, { label: string; color: string }> = {
    pending: { label: "En attente", color: "bg-yellow-100 text-yellow-800" },
    paid: { label: "Payée", color: "bg-green-100 text-green-800" },
    failed: { label: "Échouée", color: "bg-red-100 text-red-800" }
  };

  return (
    <div>
      <h1 className="text-4xl font-title mb-8">Gestion des commandes</h1>

      {commandes.length === 0 ? (
        <div className="bg-white p-8 rounded-lg text-center">
          <p className="text-gray-600">Aucune commande pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {commandes.map((commande) => {
            const info = statusLabels[commande.status] || statusLabels.pending;
            return (
              <div key={commande.id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Commande ID</p>
                    <p className="font-mono text-sm">{commande.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${info.color}`}>
                    {info.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b">
                  <div>
                    <p className="text-xs text-gray-600 uppercase">Total</p>
                    <p className="font-semibold">
                      {(commande.total / 100).toLocaleString("fr-FR")} {commande.currency}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase">Articles</p>
                    <p className="font-semibold">{commande.items.length}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase">Client</p>
                    <p className="font-semibold">{commande.user?.email || "Anonyme"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase">Date</p>
                    <p className="text-sm">{new Date(commande.createdAt).toLocaleDateString("fr-FR")}</p>
                  </div>
                </div>

                {commande.items.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-600 uppercase mb-2">Articles</p>
                    <ul className="space-y-1 text-sm">
                      {commande.items.map((item) => (
                        <li key={item.id} className="text-gray-700">
                          • {item.name} × {item.quantity} = {(item.price / 100).toLocaleString("fr-FR")}{" "}
                          {commande.currency}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-2">
                  <button className="text-sage text-sm hover:underline">Détails</button>
                  {commande.status === "paid" && (
                    <button className="text-blue-600 text-sm hover:underline">Expédier</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
