export const ASSETS = {
  sneakerUrls: ["/images/sneaker.png"],
  sneakerModel: null as string | null,
  categories: {
    fashion: {
      label: "Fashion",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80&auto=format&fit=crop",
    },
    accessories: {
      label: "Accessories",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80&auto=format&fit=crop",
    },
    tech: {
      label: "Tech",
      image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&q=80&auto=format&fit=crop",
    },
    fragrance: {
      label: "Fragrances",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80&auto=format&fit=crop",
    },
  },
} as const;
