import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { collections, getCollectionProducts } from "@/data/products";

export const Route = createFileRoute("/collections/")({
  head: () => ({
    meta: [
      { title: "All Collections — Women Beauty" },
      {
        name: "description",
        content:
          "Browse every Women Beauty collection: kurtis, 1-piece dresses, 2-piece sets, festive wear, new arrivals and best sellers.",
      },
      { property: "og:title", content: "All Collections — Women Beauty" },
      {
        property: "og:description",
        content: "Kurtis, dresses, sets and festive edits — the full Women Beauty wardrobe.",
      },
    ],
  }),
  component: CollectionsIndex,
});

function CollectionsIndex() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 py-16 lg:px-10 lg:py-24">
      <Reveal>
        <p className="eyebrow">Collections</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl">The Women Beauty Wardrobe</h1>
        <p className="mt-4 max-w-xl text-sm text-muted-foreground">
          Six edits, one idea — clothing that feels effortless, beautiful and unmistakably yours.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((cl, i) => {
          const items = getCollectionProducts(cl.slug);
          const cover = items[0]?.images[0];
          return (
            <Reveal key={cl.slug} delay={i * 0.06}>
              <Link
                to="/collections/$slug"
                params={{ slug: cl.slug }}
                className="group block overflow-hidden"
              >
                <div className="aspect-4/5 overflow-hidden bg-secondary">
                  {cover && (
                    <img
                      src={cover}
                      alt={`${cl.title} collection`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104"
                    />
                  )}
                </div>
                <h2 className="mt-5 font-display text-2xl">{cl.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{cl.description}</p>
                <p className="eyebrow mt-3">{items.length} pieces</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
