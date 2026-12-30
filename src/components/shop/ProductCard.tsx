"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/config/products";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";

interface Props {
  product: Product;
  index: number;
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

export default function ProductCard({ product, index }: Props) {
  const [imageError, setImageError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const isWishlisted = wishlistIds.includes(product.id);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.2 + (index % 8) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col"
    >
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f] transition-all duration-500 hover:border-violet-400/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]"
      >
        {/* Badges */}
        {discount > 0 && (
          <span className="absolute left-4 top-4 z-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 px-3 py-1 text-[10px] font-bold tracking-wide text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]">
            -{discount}%
          </span>
        )}
        {product.isNew && discount === 0 && (
          <span className="absolute left-4 top-4 z-20 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur-md">
            NEW
          </span>
        )}

        {/* Wishlist heart */}
        <button
          onClick={handleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-violet-400/50"
        >
          <Heart
            size={16}
            className={
              isWishlisted ? "fill-violet-500 text-violet-500" : "text-white"
            }
          />
        </button>

        {/* Image — covers the whole card, always visible, with fallback */}
        <Image
          src={imageError ? FALLBACK_IMAGE : product.image}
          alt={product.name}
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setImageError(true)}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Bottom gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
      </Link>

      {/* Meta */}
      <div className="mt-4 flex flex-col gap-2">
        <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
          {product.categoryLabel}
        </p>

        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-display truncate text-base font-semibold text-white transition-colors group-hover:text-violet-300">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.round(product.rating)
                  ? "fill-violet-500 text-violet-500"
                  : "text-white/20"
              }
            />
          ))}
          <span className="ml-1 text-[10px] text-white/40">
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold text-white">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-white/40 line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
          className={`mt-2 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
            addedToCart
              ? "border border-green-500/40 bg-green-500/20 text-green-400"
              : "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)]"
          }`}
        >
          <ShoppingBag size={14} />
          {addedToCart ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </motion.article>
  );
}