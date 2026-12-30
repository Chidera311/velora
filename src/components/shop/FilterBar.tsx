"use client";

import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { motion } from "framer-motion";

export type SortOption = "newest" | "price-asc" | "price-desc" | "popularity";
export type PriceRange = "all" | "under-500" | "500-1000" | "over-1000";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  priceRange: PriceRange;
  onPriceRangeChange: (price: PriceRange) => void;
  totalResults: number;
}

export default function FilterBar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  totalResults,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between"
    >
      {/* Search */}
      <div className="relative w-full lg:max-w-sm">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-white/40 focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300"
        />
      </div>

      {/* Right — filters + count */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40 pointer-events-none z-10" />
          <select
            value={priceRange}
            onChange={(e) => onPriceRangeChange(e.target.value as PriceRange)}
            aria-label="Filter by price"
            className="pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-xs tracking-wider text-white appearance-none cursor-pointer hover:bg-white/10 focus:outline-none focus:border-violet-500/50 transition-all duration-300"
          >
            <option value="all" className="bg-black">All Prices</option>
            <option value="under-500" className="bg-black">Under $500</option>
            <option value="500-1000" className="bg-black">$500 - $1000</option>
            <option value="over-1000" className="bg-black">Over $1000</option>
          </select>
        </div>

        <div className="relative">
          <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40 pointer-events-none z-10" />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort by"
            className="pl-9 pr-4 py-3 bg-white/5 border border-white/10 rounded-full text-xs tracking-wider text-white appearance-none cursor-pointer hover:bg-white/10 focus:outline-none focus:border-violet-500/50 transition-all duration-300"
          >
            <option value="newest" className="bg-black">Newest</option>
            <option value="price-asc" className="bg-black">Price: Low to High</option>
            <option value="price-desc" className="bg-black">Price: High to Low</option>
            <option value="popularity" className="bg-black">Popularity</option>
          </select>
        </div>

        <div className="text-xs tracking-wider text-white/40 ml-2 whitespace-nowrap">
          {totalResults} {totalResults === 1 ? "product" : "products"}
        </div>
      </div>
    </motion.div>
  );
}
