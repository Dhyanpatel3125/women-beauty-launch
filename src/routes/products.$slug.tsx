import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { Heart, Minus, Plus, Star, Truck } from "lucide-react";
import { useState } from "react";
import { ProductGallery } from "@/components/ProductGallery";
import { RecommendationCarousel } from "@/components/RecommendationCarousel";
import { ReviewSection } from "@/components/ReviewSection";
import { SizeGuide } from "@/components/SizeGuide";
import { formatINR, getProduct, products, SIZES } from "@/data/products";
import { useShop } from "@/lib/shop-store";
import { LOW_STOCK_THRESHOLD, useLiveProduct } from "@/lib/use-inventory";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Product unavailable — Women Beauty" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} — Women Beauty`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "product" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { product } = useLiveProduct(getProduct(slug)!);
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [size, setSize] = useState("M");
  const stockFor = (s: string) => product.stockBySize?.find((v) => v.size === s)?.stock;
  const selectedStock = stockFor(size);
  const activeSize = product.sizes.includes(size) ? size : (product.sizes[0] ?? size);
  const [colour, setColour] = useState(product.colours[0]!.name);
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState("");
  const [eta, setEta] = useState<string | null>(null);

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const saved = isWishlisted(product.slug);
  const alike = products.filter((p) => p.slug !== product.slug && p.categorySlug === product.categorySlug).slice(0, 4);
  const complete = products.filter((p) => p.categorySlug !== product.categorySlug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Women Beauty" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 lg:px-10 lg:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link
          to="/collections/$slug"
          params={{ slug: product.categorySlug }}
          className="hover:text-foreground"
        >
          {product.category}
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} alt={`${product.name} — Women Beauty`} />

        <div className="lg:pt-4">
          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight">{product.name}</h1>

          <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              {product.rating}
            </span>
            <span>·</span>
            <span>{product.reviews} reviews</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl">{formatINR(product.price)}</span>
            <span className="text-sm text-muted-foreground line-through">{formatINR(product.mrp)}</span>
            <span className="text-xs tracking-[0.15em] text-accent uppercase">{discount}% off</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Inclusive of all taxes</p>

          <div className="mt-8">
            <p className="eyebrow">
              Colour · <span className="text-foreground">{colour}</span>
            </p>
            <div className="mt-3 flex gap-3">
              {product.colours.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => setColour(c.name)}
                  className={cn(
                    "h-8 w-8 rounded-full ring-1 transition-all",
                    colour === c.name ? "ring-2 ring-foreground ring-offset-2" : "ring-border",
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="eyebrow">
                Size · <span className="text-foreground">{activeSize}</span>
              </p>
              <SizeGuide />
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SIZES.map((s) => {
                const left = stockFor(s);
                const soldOut = left === 0;
                return (
                <button
                  key={s}
                  type="button"
                  disabled={soldOut}
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-12 border px-4 py-3 text-xs tracking-[0.12em] transition-colors",
                    size === s
                      ? "border-foreground bg-foreground text-primary-foreground"
                      : "border-border hover:border-foreground/50",
                    soldOut && "cursor-not-allowed text-muted-foreground line-through opacity-50",
                  )}
                >
                  {s}
                </button>
                );
              })}
            </div>
            {typeof selectedStock === "number" && selectedStock > 0 && selectedStock <= LOW_STOCK_THRESHOLD && (
              <p className="mt-3 text-xs tracking-[0.12em] text-accent uppercase">
                Only {selectedStock} left in size {size}
              </p>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              {product.fit}. Model is 5'7" and wears a size S.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <div className="flex items-center border border-border">
              <button type="button" aria-label="Decrease quantity" className="px-3.5 py-3" onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center text-sm">{qty}</span>
              <button type="button" aria-label="Increase quantity" className="px-3.5 py-3" onClick={() => setQty(qty + 1)}>
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              {product.inStock ? "In stock · ships in 24 hours" : "Currently sold out"}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => addToCart(product, { size: activeSize, colour, qty })}
              className="flex-1 bg-foreground py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent disabled:opacity-40"
            >
              Add to Cart
            </button>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={() => {
                addToCart(product, { size: activeSize, colour, qty });
                navigate({ to: "/checkout" });
              }}
              className="flex-1 border border-foreground/25 py-4 text-[0.65rem] tracking-[0.28em] uppercase transition-colors hover:bg-secondary disabled:opacity-40"
            >
              Buy Now
            </button>
            <button
              type="button"
              aria-label="Save to wishlist"
              onClick={() => toggleWishlist(product.slug)}
              className="grid place-items-center border border-foreground/25 px-5 py-4 transition-colors hover:bg-secondary"
            >
              <Heart className={cn("h-4 w-4", saved && "fill-accent text-accent")} />
            </button>
          </div>

          <section className="mt-12 border-t border-border pt-8">
            <h2 className="eyebrow">Why you'll love it</h2>
            <dl className="mt-5 space-y-4 text-sm">
              {[
                ["Fabric", product.fabric],
                ["Fit", product.fit],
                ["Comfort", product.comfort],
                ["Occasion", product.occasion],
                ["Care", product.care],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[110px_1fr] gap-4 border-b border-border/60 pb-4">
                  <dt className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">{k}</dt>
                  <dd className="text-muted-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-10 border border-border p-6">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <p className="eyebrow">Delivery</p>
            </div>
            <form
              className="mt-4 flex gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^\d{6}$/.test(pincode)) {
                  setEta("Please enter a valid 6-digit pincode.");
                  return;
                }
                const days = 2 + (Number(pincode[0]) % 4);
                setEta(`Delivery in ${days}–${days + 2} days · Free shipping over ₹2,999`);
              }}
            >
              <label className="sr-only" htmlFor="pincode">
                Enter your pincode
              </label>
              <input
                id="pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter your pincode"
                inputMode="numeric"
                className="min-w-0 flex-1 border-b border-foreground/25 bg-transparent py-2 text-sm outline-none focus:border-foreground"
              />
              <button type="submit" className="text-[0.65rem] tracking-[0.2em] uppercase underline underline-offset-4">
                Check
              </button>
            </form>
            {eta && <p className="mt-3 text-sm text-muted-foreground">{eta}</p>}
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Easy 7-day returns and exchanges. Free pickup across India. Quality checked before
              dispatch.
            </p>
          </section>
        </div>
      </div>

      <div className="mt-24 space-y-20">
        <ReviewSection product={product} />
        <RecommendationCarousel title="Complete the Look" items={complete} />
        <RecommendationCarousel title="You May Also Like" items={alike} />
      </div>
    </div>
  );
}
