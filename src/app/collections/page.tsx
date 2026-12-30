import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { PRODUCTS } from "@/config/products";

const COLLECTIONS = [
  {
    title: "The Obsidian Series",
    subtitle: "Winter 2026 — Limited Edition",
    description: "A darker take on the VELORA aesthetic. Matte black, chrome accents, and deep violet light.",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80",
    category: "fashion" as const,
  },
  {
    title: "Future Tech",
    subtitle: "Audio & Wearables",
    description: "Spatial audio, adaptive lighting, and materials that feel like they belong to 2030.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    category: "tech" as const,
  },
  {
    title: "Chrome Icons",
    subtitle: "Accessories",
    description: "Timepieces and personal objects crafted with obsessive precision.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    category: "accessories" as const,
  },
  {
    title: "The Scent Archive",
    subtitle: "Fragrances",
    description: "The most personal expression of the VELORA identity — worn, not seen.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80",
    category: "fragrance" as const,
  },
];

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
              Curated Worlds
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-6xl">
              Collections
            </h1>
            <p className="mt-4 max-w-xl text-sm text-white/60">
              Four worlds. One standard. Explore the VELORA collections —
              each one a complete expression of the brand.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {COLLECTIONS.map((c) => {
              const count = PRODUCTS.filter((p) => p.category === c.category).length;
              return (
                <Link
                  key={c.title}
                  href={`/shop?category=${c.category}`}
                  className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-velora-ink"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <p className="text-xs uppercase tracking-[0.25em] text-violet-400">
                      {c.subtitle}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-bold text-white">
                      {c.title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm text-white/70">
                      {c.description}
                    </p>
                    <p className="mt-4 text-xs uppercase tracking-wider text-white/50">
                      {count} {count === 1 ? "product" : "products"} →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}