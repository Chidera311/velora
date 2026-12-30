"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, Star, ShoppingBag, Heart } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import { PRODUCTS } from "@/config/products";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  if (!product) {
    return (
      <main className="min-h-screen bg-velora-black">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 pt-40 text-center">
          <h1 className="font-display mb-4 text-3xl font-bold text-white">
            Product not found
          </h1>
          <Link
            href="/shop"
            className="text-sm text-violet-400 hover:text-violet-300"
          >
            ← Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <main className="min-h-screen bg-velora-black">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-10">
        <Link
          href="/shop"
          className="mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 transition-colors hover:text-violet-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f]"
          >
            <Image
              src={imageError ? FALLBACK_IMAGE : product.image}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              onError={() => setImageError(true)}
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-violet-400">
                {product.categoryLabel}
              </p>
              <h1 className="font-display text-gradient-chrome text-4xl font-bold leading-tight lg:text-5xl">
                {product.name}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-violet-400 text-violet-400"
                      : "text-white/20"
                  }`}
                />
              ))}
              <span className="ml-2 text-sm text-white/60">
                {product.rating.toFixed(1)} · {product.reviews} reviews
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-white">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-white/40 line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="leading-relaxed text-white/70">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <button
                onClick={handleAdd}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  added
                    ? "border border-green-500/40 bg-green-500/20 text-green-400"
                    : "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)]"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {added ? "Added ✓" : "Add to Cart"}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-violet-400 hover:text-violet-300"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted ? "fill-violet-500 text-violet-500" : ""
                  }`}
                />
                {isWishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-sm italic text-white/40">
                Full product detail page coming in Phase 5 — gallery, sizes,
                quantity selector, related products, and specifications will be
                added.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
