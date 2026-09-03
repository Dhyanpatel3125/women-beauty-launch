import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { products } from "@/data/products";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — Women Beauty" },
      { name: "description", content: "The Women Beauty pieces you've saved for later." },
      { property: "og:title", content: "Wishlist — Women Beauty" },
      { property: "og:description", content: "Your saved Women Beauty pieces." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-12 lg:px-10 lg:py-20">
      <h1 className="font-display text-4xl">Wishlist</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {items.length > 0 ? `${items.length} saved pieces` : "Nothing saved yet."}
      </p>

      {items.length === 0 ? (
        <div className="py-24 text-center">
          <Link
            to="/collections"
            className="inline-block bg-foreground px-9 py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase"
          >
            Discover pieces
          </Link>
        </div>
      ) : (
        <div className="mt-12">
          <ProductGrid items={items} />
        </div>
      )}
    </div>
  );
}
