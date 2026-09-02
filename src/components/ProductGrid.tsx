import { motion } from "motion/react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/data/products";

export function ProductGrid({ items }: { items: Product[] }) {
  if (items.length === 0) {
    return (
      <div className="col-span-full py-24 text-center">
        <p className="font-display text-2xl">Nothing matches these filters.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Try removing a colour or widening the price range.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4">
      {items.map((product, i) => (
        <motion.div
          key={product.id}
          layout
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: Math.min(i * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductCard product={product} priority={i < 4} />
        </motion.div>
      ))}
    </div>
  );
}
