"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ShopHeader from "@/components/shop/ShopHeader";
import CategoryNav from "@/components/shop/CategoryNav";
import FilterBar, {
  type SortOption,
  type PriceRange,
} from "@/components/shop/FilterBar";
import ProductGrid from "@/components/shop/ProductGrid";
import { PRODUCTS, type Category } from "@/config/products";

const CATEGORY_ALIASES: Record<string, Category | "all"> = {
  all: "all",
  fashion: "fashion",
  accessories: "accessories",
  tech: "tech",
  technology: "tech",
  fragrance: "fragrance",
  fragrances: "fragrance",
};

const VALID_SORTS: SortOption[] = [
  "newest",
  "price-asc",
  "price-desc",
  "popularity",
];

const VALID_PRICES: PriceRange[] = [
  "all",
  "under-500",
  "500-1000",
  "over-1000",
];

function normalizeCategory(raw: string | null): Category | "all" {
  if (!raw) return "all";
  return CATEGORY_ALIASES[raw.toLowerCase()] ?? "all";
}

function normalizeSort(raw: string | null): SortOption {
  return raw && VALID_SORTS.includes(raw as SortOption)
    ? (raw as SortOption)
    : "newest";
}

function normalizePrice(raw: string | null): PriceRange {
  return raw && VALID_PRICES.includes(raw as PriceRange)
    ? (raw as PriceRange)
    : "all";
}

function ShopPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = normalizeCategory(searchParams.get("category"));
  const initialSearch = searchParams.get("q") ?? "";
  const initialSort = normalizeSort(searchParams.get("sort"));
  const initialPrice = normalizePrice(searchParams.get("price"));

  const [category, setCategory] = useState<Category | "all">(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [priceRange, setPriceRange] = useState<PriceRange>(initialPrice);

  useEffect(() => {
    const urlCategory = normalizeCategory(searchParams.get("category"));
    const urlSearch = searchParams.get("q") ?? "";
    const urlSort = normalizeSort(searchParams.get("sort"));
    const urlPrice = normalizePrice(searchParams.get("price"));

    setCategory(urlCategory);
    setSearch(urlSearch);
    setSort(urlSort);
    setPriceRange(urlPrice);
  }, [searchParams]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (search.trim()) params.set("q", search.trim());
    if (sort !== "newest") params.set("sort", sort);
    if (priceRange !== "all") params.set("price", priceRange);

    const query = params.toString();
    const newUrl = query ? `/shop?${query}` : "/shop";

    router.replace(newUrl, { scroll: false });
  }, [category, search, sort, priceRange, router]);

  const filteredProducts = useMemo(() => {
    let results = [...PRODUCTS];

    if (category !== "all") {
      results = results.filter((p) => p.category === category);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (priceRange === "under-500") {
      results = results.filter((p) => p.price < 500);
    } else if (priceRange === "500-1000") {
      results = results.filter((p) => p.price >= 500 && p.price <= 1000);
    } else if (priceRange === "over-1000") {
      results = results.filter((p) => p.price > 1000);
    }

    if (sort === "price-asc") {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      results.sort((a, b) => b.price - a.price);
    } else if (sort === "popularity") {
      results.sort((a, b) => b.popularity - a.popularity);
    } else {
      results.sort((a, b) => {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return a.id.localeCompare(b.id);
      });
    }

    return results;
  }, [category, search, sort, priceRange]);

  return (
    <main className="relative min-h-screen bg-velora-black pt-20">
      <Navbar />

      <ShopHeader />

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="mb-8">
          <CategoryNav active={category} onChange={setCategory} />
        </div>

        <div className="mb-12">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            sort={sort}
            onSortChange={setSort}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            totalResults={filteredProducts.length}
          />
        </div>

        <ProductGrid products={filteredProducts} />
      </section>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-velora-black" />}>
      <ShopPageContent />
    </Suspense>
  );
}