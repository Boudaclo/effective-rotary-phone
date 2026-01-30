import { prisma } from "@/lib/prisma";
import ProductGallery from "@/components/ProductGallery";

type Props = { params: { slug: string } };

export default async function ProductPage({ params }: Props) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!product) return <div>Produit introuvable</div>;

  const priceDisplay = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: product.currency }).format(product.price / 100);

  return (
    <section>
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <ProductGallery images={product.images} />
        <div>
          <h1 className="text-3xl font-title">{product.name}</h1>
          <p className="mt-4 text-2xl text-anthracite font-semibold">{priceDisplay}</p>
          <p className="mt-6 text-gray-700">{product.description}</p>

          <div className="mt-6 flex items-center gap-4">
            <form action={`/api/stripe/checkout`} method="POST">
              <input type="hidden" name="productId" value={product.id} />
              <button type="submit" className="bg-champagne text-white px-6 py-3 rounded">Acheter</button>
            </form>
            <button onClick={() => { /* client add to cart: handled in client component */ }} className="border px-4 py-2 rounded">Ajouter au panier</button>
          </div>
        </div>
      </div>
    </section>
  );
}