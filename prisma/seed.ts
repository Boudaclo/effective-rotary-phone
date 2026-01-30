import { PrismaClient } from "@prisma/client";
import type { Currency } from "@prisma/client";

const prisma = new PrismaClient();

interface ProductData {
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: Currency;
  images: string[];
  inStock: number;
}

async function main() {
  const products: ProductData[] = [
    {
      name: "Sac en cuir Noble",
      slug: "sac-en-cuir-noble",
      description: "Sac en cuir pleine fleur, finitions dorées.",
      price: 250000,
      currency: "XOF",
      images: ["https://res.cloudinary.com/demo/image/upload/sample.jpg"],
      inStock: 5
    },
    {
      name: "Montre Élégance",
      slug: "montre-elegance",
      description: "Montre mécanique haut de gamme, bracelet cuir.",
      price: 1200000,
      currency: "XOF",
      images: ["https://res.cloudinary.com/demo/image/upload/sample.jpg"],
      inStock: 2
    }
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p
    });
  }

  console.log("✅ Database seeded successfully");
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });