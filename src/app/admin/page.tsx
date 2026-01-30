import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const totalProducts = await prisma.product.count();
  const totalOrders = await prisma.order.count();
  const totalRevenue = await prisma.order.aggregate({
    _sum: { total: true }
  });
  const paidOrders = await prisma.order.count({
    where: { status: "paid" }
  });

  const revenueAmount = totalRevenue._sum.total || 0;

  return (
    <div>
      <h1 className="text-4xl font-title mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Produits"
          value={totalProducts}
          icon="📦"
          href="/admin/produits"
        />
        <StatCard
          title="Commandes"
          value={totalOrders}
          icon="📋"
          href="/admin/commandes"
        />
        <StatCard
          title="Commandes payées"
          value={paidOrders}
          icon="✅"
          href="/admin/commandes"
        />
        <StatCard
          title="Revenu total"
          value={`${(revenueAmount / 100).toLocaleString("fr-FR")} XOF`}
          icon="💰"
          href="/admin/commandes"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <QuickActionCard
          title="Ajouter un produit"
          description="Créer un nouveau produit"
          href="/admin/produits/nouveau"
          icon="➕"
        />
        <QuickActionCard
          title="Voir les commandes"
          description="Gérer les commandes en cours"
          href="/admin/commandes"
          icon="👁️"
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  href
}: {
  title: string;
  value: number | string;
  icon: string;
  href: string;
}) {
  return (
    <Link href={href}>
      <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">{title}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
          </div>
          <div className="text-4xl">{icon}</div>
        </div>
      </div>
    </Link>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  icon
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
}) {
  return (
    <Link href={href}>
      <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer border-2 border-sage">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{icon}</div>
          <div>
            <h3 className="text-xl font-semibold">{title}</h3>
            <p className="text-gray-600">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
