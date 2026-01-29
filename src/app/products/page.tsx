import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";

export const revalidate = 10;

export default async function ProductsPage() {
  const products = await prisma.product.findMany({ take: 20 });

  return (
    <section>
      <h2 className="text-2xl font-title mb-6">Produits</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} name={p.name} price={p.price} currency={p.currency} image={p.images?.[0]} slug={p.slug} id={p.id} />
        ))}
      </div>
    </section>
  );
}