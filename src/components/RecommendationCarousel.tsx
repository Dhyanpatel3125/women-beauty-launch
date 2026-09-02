import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/data/products";

export function RecommendationCarousel({
  title,
  items,
}: {
  title: string;
  items: Product[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="border-t border-border pt-14">
      <h2 className="font-display text-3xl">{title}</h2>
      <div className="mt-8 flex gap-5 overflow-x-auto pb-2 hide-scrollbar sm:gap-7">
        {items.map((p) => (
          <div key={p.id} className="w-[62%] shrink-0 sm:w-[36%] lg:w-[23%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
