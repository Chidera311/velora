"use client";

import { motion } from "framer-motion";
import type { Product } from "@/config/products";
import ProductCard from "./ProductCard";
import { Search } from "lucide-react";

interface Props {
  products: Product[];
}

export default function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
          <Search className="w-6 h-6 text-white/40" />
        </div>
        <h3 className="font-display text-xl font-semibold text-white mb-2">
          No products found
        </h3>
        <p className="text-sm text-white/40 max-w-sm">
          Try adjusting your filters or search query to find what you're looking for.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="shop-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
