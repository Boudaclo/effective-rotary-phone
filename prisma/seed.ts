import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: "Sac en cuir Noble",
      slug: "sac-en-cuir-noble",
      description: "Sac en cuir pleine fleur, finitions dorées.",
      price: 250000, // en centimes ou unité mineure (XOF example)
      currency: "XOF",
      images: [
        "https://res.cloudinary.com/demo/image/upload/sample.jpg"
      ],
      inStock: 5
    },
    {
      name: "Montre Élégance",
      slug: "montre-elegance",
      description: "Montre mécanique haut de gamme, bracelet cuir.",
      price: 1200000,
      currency: "XOF",
      images: [
        "https://res.cloudinary.com/demo/image/upload/sample.jpg"
      ],
      inStock: 2
    }
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p as any
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });