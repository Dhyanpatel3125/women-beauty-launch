import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { FilterPanel } from "@/components/FilterPanel";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { collections, getCollection, getCollectionProducts } from "@/data/products";
import { useLiveProducts } from "@/lib/use-inventory";
import {
  activeFilterCount,
  applyFilters,
  emptyFilters,
  SORT_LABELS,
  type Filters,
  type SortKey,
} from "@/lib/filters";

export const Route = createFileRoute("/collections/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { title: collection.title, description: collection.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Collection unavailable — Women Beauty" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.title} — Women Beauty`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { slug } = Route.useParams();
  const collection = getCollection(slug) ?? collections[0]!;
  const catalogue = useMemo(() => getCollectionProducts(collection.slug), [collection.slug]);
  const { items: base, ready } = useLiveProducts(catalogue);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<SortKey>("featured");
  const [sheetOpen, setSheetOpen] = useState(false);

  const items = useMemo(() => applyFilters(base, filters, sort), [base, filters, sort]);
  const count = activeFilterCount(filters);

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 lg:px-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link to="/collections" className="hover:text-foreground">
          Collections
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">{collection.title}</span>
      </nav>

      <Reveal className="mt-8">
        <h1 className="font-display text-4xl leading-tight sm:text-5xl">{collection.heading}</h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {collection.description}
        </p>
      </Reveal>

      <div className="mt-10 flex items-center justify-between gap-4 border-y border-border py-4">
        <p className="eyebrow">
          {items.length} pieces
          {ready ? " · live stock" : ""}
        </p>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="flex items-center gap-2 text-[0.65rem] tracking-[0.2em] uppercase lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filter{count > 0 ? ` (${count})` : ""}
          </button>
          <label className="flex items-center gap-2 text-[0.65rem] tracking-[0.2em] uppercase">
            <span className="hidden sm:inline text-muted-foreground">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent text-[0.65rem] tracking-[0.2em] uppercase outline-none"
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {SORT_LABELS[k]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-10 gap-12 lg:grid lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <FilterPanel filters={filters} onChange={setFilters} />
          </div>
        </aside>
        <ProductGrid items={items} />
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="fixed inset-0 z-70 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-foreground/35" onClick={() => setSheetOpen(false)} />
            <motion.div
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto bg-card px-6 pt-5 pb-24"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="eyebrow">Refine</span>
                <button type="button" aria-label="Close filters" onClick={() => setSheetOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel filters={filters} onChange={setFilters} />
              <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card px-6 py-4">
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="w-full bg-foreground py-3.5 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase"
                >
                  Show {items.length} pieces
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
