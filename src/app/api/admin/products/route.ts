import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const productSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  category: z.enum(["fashion", "accessories", "tech", "fragrance"]),
  categoryLabel: z.string().min(1),
  price: z.number().int().positive(),
  originalPrice: z.number().int().positive().optional().nullable(),
  image: z.string().url(),
  gallery: z.array(z.string().url()).optional().default([]),
  rating: z.number().min(0).max(5).optional().default(0),
  reviews: z.number().int().nonnegative().optional().default(0),
  popularity: z.number().int().nonnegative().optional().default(0),
  isNew: z.boolean().optional().default(false),
  inStock: z.boolean().optional().default(true),
  description: z.string().min(1),
  sizes: z.array(z.string()).optional().default([]),
  specs: z.array(z.object({ label: z.string(), value: z.string() })).optional().default([]),
});

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") return null;
  return session;
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const id = `custom-${data.slug}-${Date.now()}`;

    const product = await prisma.product.create({
      data: {
        id,
        slug: data.slug,
        name: data.name,
        category: data.category,
        categoryLabel: data.categoryLabel,
        price: data.price,
        originalPrice: data.originalPrice ?? null,
        image: data.image,
        gallery: data.gallery,
        rating: data.rating,
        reviews: data.reviews,
        popularity: data.popularity,
        isNew: data.isNew,
        inStock: data.inStock,
        description: data.description,
        sizes: data.sizes,
        specs: data.specs,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/products error:", err);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}