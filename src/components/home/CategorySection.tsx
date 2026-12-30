"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

const CATEGORIES = [
  {
    name: "Fashion",
    slug: "fashion",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Technology",
    slug: "technology",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Fragrances",
    slug: "fragrances",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CategorySection() {
  return (
    <section id="categories" className="relative bg-velora-black py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-velora-purple">
                Curated
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
                Shop by Category
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-400">
              Four worlds. One standard of excellence. Explore the VELORA
              universe.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 0.08}>
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/5"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {cat.name}
                  </h3>
                  <span className="mt-1 inline-block text-xs uppercase tracking-[0.25em] text-velora-purple opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Explore →
                  </span>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition-all duration-500 group-hover:ring-velora-electric/60 group-hover:shadow-glow-sm" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
