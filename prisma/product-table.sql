CREATE TABLE IF NOT EXISTS "Product" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "categoryLabel" TEXT NOT NULL,
  "price" INTEGER NOT NULL,
  "originalPrice" INTEGER,
  "image" TEXT NOT NULL,
  "gallery" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "rating" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "reviews" INTEGER NOT NULL DEFAULT 0,
  "popularity" INTEGER NOT NULL DEFAULT 0,
  "isNew" BOOLEAN NOT NULL DEFAULT false,
  "inStock" BOOLEAN NOT NULL DEFAULT true,
  "description" TEXT NOT NULL,
  "sizes" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "specs" JSONB NOT NULL DEFAULT '[]'::JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Product_slug_key" ON "Product"("slug");