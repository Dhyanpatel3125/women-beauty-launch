import type { Product } from "@/data/products";

export type Filters = {
  category: string[];
  size: string[];
  colour: string[];
  fabric: string[];
  occasion: string[];
  sleeve: string[];
  maxPrice: number;
  inStockOnly: boolean;
};

export const emptyFilters: Filters = {
  category: [],
  size: [],
  colour: [],
  fabric: [],
  occasion: [],
  sleeve: [],
  maxPrice: 8000,
  inStockOnly: false,
};

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export const SORT_LABELS: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Top Rated",
};

export function applyFilters(items: Product[], f: Filters, sort: SortKey) {
  const filtered = items.filter((p) => {
    if (f.category.length && !f.category.includes(p.category)) return false;
    if (f.size.length && !f.size.some((s) => p.sizes.includes(s))) return false;
    if (f.colour.length && !f.colour.some((c) => p.colours.some((pc) => pc.name === c)))
      return false;
    if (f.fabric.length && !f.fabric.includes(p.fabric)) return false;
    if (f.occasion.length && !f.occasion.includes(p.occasion)) return false;
    if (f.sleeve.length && !f.sleeve.includes(p.sleeve)) return false;
    if (p.price > f.maxPrice) return false;
    if (f.inStockOnly && !p.inStock) return false;
    return true;
  });

  const sorted = [...filtered];
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
  return sorted;
}

export const activeFilterCount = (f: Filters) =>
  f.category.length +
  f.size.length +
  f.colour.length +
  f.fabric.length +
  f.occasion.length +
  f.sleeve.length +
  (f.inStockOnly ? 1 : 0) +
  (f.maxPrice < 8000 ? 1 : 0);
