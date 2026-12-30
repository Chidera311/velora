"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { PRODUCTS } from "@/config/products";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

export default function WishlistPage() {
  const ids = useWishlistStore((s) => s.ids);
  const toggle = useWishlistStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);

  const products = ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean) as typeof PRODUCTS;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
              Saved
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              Wishlist
            </h1>
            <p className="mt-2 text-sm text-white/50">
              {products.length} {products.length === 1 ? "item" : "items"}
            </p>
          </div>

          {products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-white/5 bg-velora-ink/50 py-24 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <Heart className="h-6 w-6 text-white/40" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-semibold text-white">
                No saved items yet
              </h2>
              <p className="mt-2 max-w-sm text-sm text-white/50">
                Tap the heart on any product to save it for later.
              </p>
              <Link
                href="/shop"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
              >
                Browse Products <ArrowRight size={14} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              <AnimatePresence>
                {products.map((p) => (
                  <motion.article
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group flex flex-col"
                  >
                    <Link
                      href={`/shop/${p.slug}`}
                      className="relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f] transition-all duration-500 hover:border-violet-400/50"
                    >
                      <Image
                        src={p.image || FALLBACK_IMAGE}
                        alt={p.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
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

                      <div className="mt-2 flex gap-2">
                        <button
                          onClick={() => addItem(p)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white"
                        >
                          <ShoppingBag size={12} />
                          Add to Cart
                        </button>
                        <button
                          onClick={() => toggle(p.id)}
                          aria-label="Remove from wishlist"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-red-500/60 hover:text-red-400"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}