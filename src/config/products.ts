// ============================================================
// VELORA — Product catalogue
// Single source of truth. Replace images/prices here.
// ============================================================

export type Category = "fashion" | "accessories" | "tech" | "fragrance";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery?: string[];
  rating: number;
  reviews: number;
  popularity: number;
  isNew: boolean;
  inStock: boolean;
  description: string;
  sizes?: string[];
  specs?: ProductSpec[];
}

export const CATEGORIES: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "fashion", label: "Fashion" },
  { value: "accessories", label: "Accessories" },
  { value: "tech", label: "Tech" },
  { value: "fragrance", label: "Fragrances" },
];

export const PRODUCTS: Product[] = [
  // === FASHION ===
  {
    id: "f1",
    slug: "velora-chrome-jacket",
    name: "Chrome Jacket",
    category: "fashion",
    categoryLabel: "Fashion",
    price: 890,
    originalPrice: 1200,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80&auto=format&fit=crop",
    ],
    rating: 4.8,
    reviews: 142,
    popularity: 95,
    isNew: true,
    inStock: true,
    description: "Liquid-metal shell jacket in reflective chrome. Water-resistant, minimalist silhouette, engineered for the streets of tomorrow.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    specs: [
      { label: "Material", value: "Recycled nylon shell, chrome-finished coating" },
      { label: "Fit", value: "Regular — true to size" },
      { label: "Care", value: "Hand wash cold, hang dry" },
      { label: "Origin", value: "Crafted in Portugal" },
    ],
  },
  {
    id: "f2",
    slug: "carbon-weave-trousers",
    name: "Carbon Weave Trousers",
    category: "fashion",
    categoryLabel: "Fashion",
    price: 420,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviews: 89,
    popularity: 78,
    isNew: false,
    inStock: true,
    description: "Technical carbon-weave fabric, tapered leg, engineered for the modern silhouette.",
    sizes: ["28", "30", "32", "34", "36"],
    specs: [
      { label: "Material", value: "Carbon-weave technical cotton blend" },
      { label: "Fit", value: "Tapered — relaxed at hip" },
      { label: "Care", value: "Machine wash 30°C" },
    ],
  },
  {
    id: "f3",
    slug: "void-silk-shirt",
    name: "Void Silk Shirt",
    category: "fashion",
    categoryLabel: "Fashion",
    price: 340,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviews: 64,
    popularity: 70,
    isNew: true,
    inStock: true,
    description: "Pure silk with a matte finish. Subtle sheen in daylight, near-black in shadow.",
    sizes: ["S", "M", "L", "XL"],
    specs: [
      { label: "Material", value: "100% Mulberry silk" },
      { label: "Fit", value: "Slim — size up for relaxed feel" },
      { label: "Care", value: "Dry clean only" },
    ],
  },
  // === ACCESSORIES ===
  {
    id: "a1",
    slug: "chrome-horizon-watch",
    name: "Chrome Horizon Watch",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 1245,
    originalPrice: 1500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviews: 210,
    popularity: 98,
    isNew: false,
    inStock: true,
    description: "Sapphire crystal face, chrome-monocoque case, automatic movement. A timepiece that belongs to the next decade.",
    sizes: ["38mm", "42mm"],
    specs: [
      { label: "Movement", value: "Automatic, 42h power reserve" },
      { label: "Case", value: "Chrome-plated titanium, sapphire crystal" },
      { label: "Water resistance", value: "100m / 10ATM" },
      { label: "Warranty", value: "5 years international" },
    ],
  },
  {
    id: "a2",
    slug: "obsidian-backpack",
    name: "Obsidian Backpack",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 380,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviews: 72,
    popularity: 65,
    isNew: false,
    inStock: true,
    description: "Weatherproof shell, 22L capacity, padded laptop sleeve, magnetic quick-access.",
    specs: [
      { label: "Volume", value: "22L" },
      { label: "Laptop fit", value: "Up to 16 inches" },
      { label: "Material", value: "Recycled ballistic nylon" },
    ],
  },
  {
    id: "a3",
    slug: "prism-sunglasses",
    name: "Prism Sunglasses",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 260,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviews: 88,
    popularity: 72,
    isNew: true,
    inStock: true,
    description: "Polarised violet tint, titanium frame, hand-polished.",
    specs: [
      { label: "Lens", value: "Polarised, UV400" },
      { label: "Frame", value: "Titanium" },
      { label: "Tint", value: "Violet gradient" },
    ],
  },
  // === TECH ===
  {
    id: "t1",
    slug: "violet-halo-headphones",
    name: "Violet Halo Headphones",
    category: "tech",
    categoryLabel: "Tech",
    price: 680,
    originalPrice: 850,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviews: 318,
    popularity: 99,
    isNew: true,
    inStock: true,
    description: "Spatial audio, adaptive noise cancellation, 40-hour battery. Ambient violet lighting ring.",
    specs: [
      { label: "Audio", value: "Spatial, adaptive ANC" },
      { label: "Battery", value: "40h playtime, 3h fast-charge" },
      { label: "Connectivity", value: "Bluetooth 5.3, USB-C" },
      { label: "Weight", value: "254g" },
    ],
  },
  {
    id: "t2",
    slug: "velora-smart-glasses",
    name: "VELORA Smart Glasses",
    category: "tech",
    categoryLabel: "Tech",
    price: 890,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviews: 96,
    popularity: 88,
    isNew: true,
    inStock: true,
    description: "AR overlays, open-ear audio, 8-hour battery. Paired with your phone or standalone.",
    specs: [
      { label: "Display", value: "Monocular AR, 500 nits" },
      { label: "Audio", value: "Open-ear bone conduction" },
      { label: "Battery", value: "8h continuous" },
    ],
  },
  {
    id: "t3",
    slug: "obsidian-drone-mini",
    name: "Obsidian Drone Mini",
    category: "tech",
    categoryLabel: "Tech",
    price: 1490,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80&auto=format&fit=crop",
    rating: 4.7,
    reviews: 58,
    popularity: 80,
    isNew: false,
    inStock: true,
    description: "4K HDR camera, 249g, 34-minute flight time, obstacle avoidance.",
    specs: [
      { label: "Camera", value: "4K HDR, 3-axis gimbal" },
      { label: "Flight time", value: "34 minutes" },
      { label: "Weight", value: "249g" },
    ],
  },
  // === FRAGRANCE ===
  {
    id: "fr1",
    slug: "noir-essence-fragrance",
    name: "Noir Essence Fragrance",
    category: "fragrance",
    categoryLabel: "Fragrances",
    price: 180,
    originalPrice: 220,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviews: 274,
    popularity: 96,
    isNew: false,
    inStock: true,
    description: "Black vanilla, smoked oud, violet leaf. 8-hour wear, unisex.",
    sizes: ["50ml", "100ml"],
    specs: [
      { label: "Notes", value: "Black vanilla, smoked oud, violet leaf" },
      { label: "Longevity", value: "8–10 hours" },
      { label: "Sillage", value: "Moderate — intimate" },
    ],
  },
  {
    id: "fr2",
    slug: "violet-horizon-fragrance",
    name: "Violet Horizon Fragrance",
    category: "fragrance",
    categoryLabel: "Fragrances",
    price: 210,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80&auto=format&fit=crop",
    rating: 4.7,
    reviews: 132,
    popularity: 85,
    isNew: true,
    inStock: true,
    description: "Bergamot, violet absolute, cedarwood. Fresh opening, warm dry-down.",
    sizes: ["50ml", "100ml"],
    specs: [
      { label: "Notes", value: "Bergamot, violet absolute, cedarwood" },
      { label: "Longevity", value: "6–8 hours" },
      { label: "Sillage", value: "Strong" },
    ],
  },
  {
    id: "fr3",
    slug: "chrome-iris-fragrance",
    name: "Chrome Iris Fragrance",
    category: "fragrance",
    categoryLabel: "Fragrances",
    price: 195,
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviews: 91,
    popularity: 74,
    isNew: false,
    inStock: true,
    description: "Iris root, metallic aldehydes, white musk. Futuristic florals.",
    sizes: ["50ml", "100ml"],
    specs: [
      { label: "Notes", value: "Iris root, metallic aldehydes, white musk" },
      { label: "Longevity", value: "7–9 hours" },
    ],
  },
];