"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Heart,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/config/products";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import ProductGallery from "./ProductGallery";
import ProductOptions from "./ProductOptions";
import Product3DPreview from "./Product3DPreview";
import RelatedProducts from "./RelatedProducts";

const RECENT_KEY = "velora:recently-viewed";

export default function ProductDetailClient() {
  const params = useParams();
  const slug = params.slug as string;
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  // Track recently viewed
  useEffect(() => {
    if (!product) return;
    try {
      const stored = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
      const next = [product.slug, ...stored.filter((s) => s !== product.slug)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      setRecentSlugs(next);
    } catch {
      // ignore
    }
  }, [product]);

  // Reset options when product changes
  useEffect(() => {
    setSelectedSize(null);
    setQuantity(1);
    setSizeError(false);
    setAdded(false);
  }, [slug]);

  const related = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
  }, [product]);

  const recentlyViewed = useMemo(() => {
    return recentSlugs
      .filter((s) => s !== slug)
      .map((s) => PRODUCTS.find((p) => p.slug === s))
      .filter(Boolean)
      .slice(0, 4) as typeof PRODUCTS;
  }, [recentSlugs, slug]);

  if (!product) {
    return (
      <main className="min-h-screen bg-velora-black">
        <div className="mx-auto max-w-7xl px-6 pt-40 text-center">
          <h1 className="font-display mb-4 text-3xl font-bold text-white">
            Product not found
          </h1>
          <Link href="/shop" className="text-sm text-violet-400 hover:text-violet-300">
            ← Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const galleryImages = product.gallery ?? [product.image];

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setSizeError(true);
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addItem({
        ...product,
        ...(selectedSize ? { name: `${product.name} — ${selectedSize}` } : {}),
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-32 lg:px-10">
        <Link
          href="/shop"
          className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 transition-colors hover:text-violet-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shop
        </Link>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* LEFT — Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ProductGallery images={galleryImages} name={product.name} />
          </motion.div>

          {/* RIGHT — Info */}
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

            <p className="leading-relaxed text-white/70">{product.description}</p>

            {/* Size + quantity */}
            <ProductOptions
              sizes={product.sizes}
              selectedSize={selectedSize}
              onSizeChange={(s) => {
                setSelectedSize(s);
                setSizeError(false);
              }}
              quantity={quantity}
              onQuantityChange={setQuantity}
              sizeError={sizeError}
            />

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  added
                    ? "border border-green-500/40 bg-green-500/20 text-green-400"
                    : !product.inStock
                    ? "cursor-not-allowed bg-white/5 text-white/30"
                    : "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)]"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {added
                  ? `Added ${quantity} ✓`
                  : !product.inStock
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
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

            {/* Trust row */}
            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {[
                { Icon: Truck, label: "Free Shipping" },
                { Icon: Shield, label: "Secure Payment" },
                { Icon: RotateCcw, label: "30-day Returns" },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon className="h-4 w-4 text-violet-400" />
                  <span className="text-[10px] uppercase tracking-wider text-white/60">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* 3D Preview */}
            <div className="pt-2">
              <Product3DPreview />
            </div>

            {/* Specs */}
            {product.specs && product.specs.length > 0 && (
              <div className="border-t border-white/10 pt-6">
                <h3 className="mb-4 font-display text-lg font-semibold text-white">
                  Specifications
                </h3>
                <dl className="space-y-2.5">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-start justify-between gap-6 border-b border-white/5 pb-2.5 text-sm"
                    >
                      <dt className="text-white/50">{spec.label}</dt>
                      <dd className="text-right text-white/90">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts products={related} />

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <RelatedProducts products={recentlyViewed} />
      )}
    </>
  );
}