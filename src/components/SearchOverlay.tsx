import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { formatINR, products } from "@/data/products";
import { useShop } from "@/lib/shop-store";

const SUGGESTED = [
  "Cotton Kurtis",
  "2-Piece Sets",
  "Festive Wear",
  "Floral Dresses",
  "Everyday Wear",
  "New Arrivals",
];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter((p) =>
        [p.name, p.category, p.fabric, p.occasion, ...p.colours.map((c) => c.name)]
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-70 bg-background"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto flex h-full max-w-4xl flex-col px-5 py-6 lg:py-12">
            <div className="flex justify-end">
              <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="mt-10 font-display text-3xl sm:text-5xl">What are you looking for?</h2>
            <div className="mt-8 flex items-center gap-3 border-b border-foreground/25 pb-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search kurtis, dresses, sets…"
                aria-label="Search products"
                className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"
              />
            </div>

            <div className="mt-8 flex-1 overflow-y-auto">
              {results.length === 0 ? (
                <div>
                  <p className="eyebrow">Suggested searches</p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SUGGESTED.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuery(s)}
                        className="border border-border px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors hover:bg-secondary"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {query.trim().length >= 2 && (
                    <p className="mt-10 text-sm text-muted-foreground">
                      No pieces matched “{query}”. Try a fabric, colour or category.
                    </p>
                  )}
                </div>
              ) : (
                <ul className="grid gap-5 sm:grid-cols-2">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to="/products/$slug"
                        params={{ slug: p.slug }}
                        onClick={() => setSearchOpen(false)}
                        className="group flex items-center gap-4"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          loading="lazy"
                          className="h-24 w-19 shrink-0 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="eyebrow">{p.category}</p>
                          <p className="font-display text-lg link-underline">{p.name}</p>
                          <p className="text-sm text-muted-foreground">{formatINR(p.price)}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
