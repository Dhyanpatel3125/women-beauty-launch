import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Product } from "@/data/products";
import { listInventory, type InventoryRow } from "@/lib/inventory.functions";

export const LOW_STOCK_THRESHOLD = 6;

export const inventoryQueryOptions = {
  queryKey: ["inventory"] as const,
  queryFn: () => listInventory(),
  staleTime: 30_000,
};

/** Live inventory, kept in sync with the backend as stock and prices change. */
export function useInventory() {
  const queryClient = useQueryClient();
  const { data } = useQuery(inventoryQueryOptions);

  useEffect(() => {
    const channel = supabase
      .channel("inventory-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "inventory_stock" }, () => {
        void queryClient.invalidateQueries({ queryKey: ["inventory"] });
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "inventory_products" }, () => {
        void queryClient.invalidateQueries({ queryKey: ["inventory"] });
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [queryClient]);

  return useMemo(() => {
    const map = new Map<string, InventoryRow>((data ?? []).map((row) => [row.slug, row]));
    return { map, ready: Boolean(data) };
  }, [data]);
}

/** Overlays live price, available sizes and stock counts onto the catalogue entry. */
export function withInventory(product: Product, row: InventoryRow | undefined): Product {
  if (!row) return product;
  const available = row.sizes.filter((s) => s.stock > 0);
  const total = row.sizes.reduce((sum, s) => sum + s.stock, 0);
  return {
    ...product,
    price: row.price,
    mrp: Math.max(row.mrp, row.price),
    sizes: available.length ? available.map((s) => s.size) : product.sizes,
    inStock: total > 0,
    stockTotal: total,
    stockBySize: row.sizes,
  };
}

export function useLiveProducts(items: Product[]) {
  const { map, ready } = useInventory();
  return useMemo(
    () => ({ items: items.map((p) => withInventory(p, map.get(p.slug))), ready }),
    [items, map, ready],
  );
}

export function useLiveProduct(product: Product) {
  const { map, ready } = useInventory();
  return { product: withInventory(product, map.get(product.slug)), ready };
}
