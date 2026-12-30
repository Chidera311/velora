import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { PRODUCTS } from "../src/config/products";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding products...");

  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        category: p.category,
        categoryLabel: p.categoryLabel,
        price: p.price,
        originalPrice: p.originalPrice ?? null,
        image: p.image,
        gallery: p.gallery ?? [],
        rating: p.rating,
        reviews: p.reviews,
        popularity: p.popularity,
        isNew: p.isNew,
        inStock: p.inStock,
        description: p.description,
        sizes: p.sizes ?? [],
        specs: (p.specs ?? []) as any,
      },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category,
        categoryLabel: p.categoryLabel,
        price: p.price,
        originalPrice: p.originalPrice ?? null,
        image: p.image,
        gallery: p.gallery ?? [],
        rating: p.rating,
        reviews: p.reviews,
        popularity: p.popularity,
        isNew: p.isNew,
        inStock: p.inStock,
        description: p.description,
        sizes: p.sizes ?? [],
        specs: (p.specs ?? []) as any,
      },
    });
  }

  console.log(`Seeded ${PRODUCTS.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });