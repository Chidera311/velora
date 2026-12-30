"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/config/products";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

interface Props {
  products: Product[];
}

export default function RelatedProducts({ products }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  if (products.length === 0) return null;

  return (
    <section className="border-t border-white/5 bg-velora-black py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-violet-400">
            You may also like
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Related Products
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((p, i) => {
            const isWishlisted = wishlistIds.includes(p.id);
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col"
              >
                <Link
                  href={`/shop/${p.slug}`}
                  className="relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f] transition-all duration-500 hover:border-violet-400/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]"
                >
                  <Image
                    src={p.image || FALLBACK_IMAGE}
                    alt={p.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(p.id);
                    }}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md"
                  >
                    <Heart
                      size={14}
                      className={
                        isWishlisted ? "fill-violet-500 text-violet-500" : "text-white"
                      }
                    />
                  </button>
                </Link>

                <div className="mt-3 flex flex-col gap-1">
                  <Link href={`/shop/${p.slug}`}>
                    <h3 className="font-display truncate text-sm font-semibold text-white hover:text-violet-300">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="text-sm font-medium text-white/80">
                    ${p.price.toLocaleString()}
                  </p>
                  <button
                    onClick={() => addItem(p)}
                    className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-violet-400 hover:bg-violet-500/10 hover:text-white"
                  >
                    <ShoppingBag size={12} />
                    Add to Cart
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}