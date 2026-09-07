import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export type InventoryRow = {
  slug: string;
  price: number;
  mrp: number;
  sizes: Array<{ size: string; stock: number }>;
};

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

export const listInventory = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const supabasePublic = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });

  const [{ data: prices }, { data: stock }] = await Promise.all([
    supabasePublic.from("inventory_products").select("slug, price, mrp"),
    supabasePublic.from("inventory_stock").select("product_slug, size, stock"),
  ]);

  const bySlug = new Map<string, InventoryRow>();
  for (const p of prices ?? []) {
    bySlug.set(p.slug, { slug: p.slug, price: p.price, mrp: p.mrp, sizes: [] });
  }
  for (const s of stock ?? []) {
    bySlug.get(s.product_slug)?.sizes.push({ size: s.size, stock: s.stock });
  }
  for (const row of bySlug.values()) {
    row.sizes.sort((a, b) => SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size));
  }

  return [...bySlug.values()];
});
