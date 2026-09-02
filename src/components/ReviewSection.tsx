import { Star } from "lucide-react";
import type { Product } from "@/data/products";

const REVIEWS = [
  {
    name: "Ananya R.",
    city: "Bengaluru",
    rating: 5,
    title: "Beautiful fabric, true to size",
    body: "The fabric is so soft and the fit is exactly as described. I wore it to work and to dinner the same day.",
  },
  {
    name: "Meera S.",
    city: "Pune",
    rating: 5,
    title: "Quietly elegant",
    body: "The colour is even prettier in person. The stitching and finishing feel far above the price.",
  },
  {
    name: "Divya K.",
    city: "Delhi",
    rating: 4,
    title: "Lovely, sized up",
    body: "I sized up for a relaxed drape and it was the right call. Delivery was quick and packaging was lovely.",
  },
];

const DISTRIBUTION = [
  { stars: 5, pct: 78 },
  { stars: 4, pct: 16 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
];

export function ReviewSection({ product }: { product: Product }) {
  return (
    <section className="border-t border-border pt-14" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="font-display text-3xl">
        Customer Reviews
      </h2>
      <div className="mt-8 grid gap-12 lg:grid-cols-[280px_1fr]">
        <div>
          <div className="flex items-end gap-3">
            <span className="font-display text-5xl">{product.rating}</span>
            <div className="pb-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{product.reviews} reviews</p>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {DISTRIBUTION.map((d) => (
              <div key={d.stars} className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="w-3">{d.stars}</span>
                <div className="h-[3px] flex-1 bg-secondary">
                  <div className="h-full bg-accent" style={{ width: `${d.pct}%` }} />
                </div>
                <span className="w-8 text-right">{d.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-border">
          {REVIEWS.map((r) => (
            <li key={r.name} className="py-6 first:pt-0">
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-3 font-display text-lg">{r.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              <p className="mt-3 text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                {r.name} · {r.city} · Verified buyer
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
