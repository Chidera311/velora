"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Heart, Star } from "lucide-react";
import type { Product } from "@/config/products";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductQuickViewModal({ product, onClose }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-violet-500/30 bg-velora-ink shadow-[0_0_60px_rgba(139,92,246,0.35)] md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all hover:border-violet-400 hover:bg-violet-500/20"
            >
              <X size={18} />
            </button>

            <div className="relative aspect-square md:aspect-auto md:min-h-[500px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-violet-400">
                {product.categoryLabel}
              </p>

              <h2 className="font-display text-3xl font-bold text-white">
                {product.name}
              </h2>

              <div className="flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.round(product.rating)
                        ? "fill-violet-400 text-violet-400"
                        : "text-white/20"
                    }
                  />
                ))}
                <span className="ml-2 text-sm text-white/50">
                  {product.rating.toFixed(1)} ({product.reviews})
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

              <p className="text-sm leading-relaxed text-white/70">
                {product.description}
              </p>

              <div className="mt-auto flex flex-col gap-3 pt-4">
                <button
                  onClick={() => addItem(product)}
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)]"
                >
                  <ShoppingBag size={16} />
                  Add to Cart
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-violet-400 hover:text-violet-300"
                  >
                    <Heart
                      size={14}
                      className={isWishlisted ? "fill-violet-500 text-violet-500" : ""}
                    />
                    {isWishlisted ? "Saved" : "Wishlist"}
                  </button>

                  <Link
                    href={`/shop/${product.slug}`}
                    className="flex flex-1 items-center justify-center rounded-full border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-violet-400 hover:text-violet-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}