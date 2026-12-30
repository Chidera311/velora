"use client";

import Image from "next/image";
import { Heart, ShoppingBag, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const PRODUCTS = [
  {
    id: "p1",
    name: "VELORA Aero Runner",
    price: 189000,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "p2",
    name: "Chrome Horizon Watch",
    price: 245000,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "p3",
    name: "Violet Halo Headphones",
    price: 132000,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "p4",
    name: "Noir Essence Fragrance",
    price: 98000,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
  },
];

function formatNaira(n: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function FeaturedSection() {
  return (
    <section id="featured" className="relative bg-velora-black py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-14 text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-velora-purple">
              Handpicked
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              Featured Products
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-velora-ink/60 backdrop-blur transition-all duration-500 hover:border-velora-electric/40 hover:shadow-glow-sm">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    aria-label="Add to wishlist"
                    onClick={() =>
                      console.info("Wishlist wired in Phase 6:", p.id)
                    }
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-zinc-300 backdrop-blur transition-colors hover:text-velora-purple"
                  >
                    <Heart size={16} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1 text-velora-purple">
                    <Star size={13} fill="currentColor" />
                    <span className="text-xs text-zinc-400">{p.rating}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">
                    {formatNaira(p.price)}
                  </p>

                  <button
                    onClick={() =>
                      console.info("Add to cart wired in Phase 6:", p.id)
                    }
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-velora-electric px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-velora-purple"
                  >
                    <ShoppingBag size={14} />
                    Add to Cart
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}