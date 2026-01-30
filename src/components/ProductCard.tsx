import React from "react";
import Link from "next/link";

type Props = {
  name: string;
  price: number;
  currency: string;
  image?: string;
  slug: string;
};

export default function ProductCard({ name, price, currency, image, slug }: Props) {
  const priceDisplay = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currency || "XOF"
  }).format(price / 100);

  return (
    <Link href={`/products/${slug}`} className="block border rounded-md overflow-hidden hover:shadow-lg">
      <div className="h-64 bg-gray-100 flex items-center justify-center">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={name} className="object-cover h-full w-full" />
        ) : (
          <div className="text-gray-400">Image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium">{name}</h3>
        <p className="text-sm text-anthracite mt-2">{priceDisplay}</p>
      </div>
    </Link>
  );
}