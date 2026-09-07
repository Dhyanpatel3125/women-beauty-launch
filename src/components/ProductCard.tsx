import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { formatINR, type Product } from "@/data/products";
import { LOW_STOCK_THRESHOLD } from "@/lib/use-inventory";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [hover, setHover] = useState(false);
  const saved = isWishlisted(product.slug);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const second = product.images[1] ?? product.images[0]!;
  const quickSize = product.sizes.includes("M") ? "M" : (product.sizes[0] ?? "M");
  const scarcest = (product.stockBySize ?? [])
    .filter((v) => v.stock > 0)
    .sort((a, b) => a.stock - b.stock)[0];
  const low =
    product.inStock && scarcest && scarcest.stock <= LOW_STOCK_THRESHOLD ? scarcest : null;

  return (
    <div
      className="group relative"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="block overflow-hidden bg-secondary/60"
        aria-label={product.name}
      >
        <div className="relative aspect-4/5 overflow-hidden">
          <img
            src={product.images[0]}
            alt={`${product.name} — ${product.category} by Women Beauty`}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              hover ? "scale-105 opacity-0" : "scale-100 opacity-100",
            )}
          />
          <img
            src={second}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              hover ? "scale-105 opacity-100" : "scale-100 opacity-0",
            )}
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-background/85 px-2 py-1 text-[0.6rem] tracking-[0.2em] uppercase backdrop-blur-sm">
              {discount}% off
            </span>
          )}
          {!product.inStock && (
            <span className="absolute inset-x-0 bottom-0 bg-foreground/80 py-2 text-center text-[0.6rem] tracking-[0.25em] text-primary-foreground uppercase">
              Sold out
            </span>
          )}
          {low !== null && (
            <span className="absolute inset-x-0 bottom-0 bg-accent/90 py-2 text-center text-[0.6rem] tracking-[0.25em] text-primary-foreground uppercase">
              Only {low.stock} left in {low.size}
            </span>
          )}
        </div>
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(product.slug)}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-background/85 backdrop-blur-sm transition-colors hover:bg-background"
      >
        <motion.span whileTap={{ scale: 0.8 }} animate={saved ? { scale: [1, 1.25, 1] } : {}}>
          <Heart
            className={cn("h-4 w-4 transition-colors", saved ? "fill-accent text-accent" : "text-foreground")}
          />
        </motion.span>
      </button>

      {product.inStock && (
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-[calc(100%-100%)] hidden px-3 transition-all duration-500 sm:block",
            hover ? "pointer-events-auto opacity-100" : "opacity-0",
          )}
          style={{ top: "calc(100% - 5.5rem)" }}
        >
          <button
            type="button"
            onClick={() => addToCart(product, { size: quickSize, colour: product.colours[0]?.name })}
            className="w-full bg-background/95 py-3 text-[0.65rem] tracking-[0.25em] uppercase backdrop-blur-sm transition-colors hover:bg-foreground hover:text-primary-foreground"
          >
            Quick Add
          </button>
        </div>
      )}

      <div
        className={cn(
          "pt-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hover ? "sm:-translate-y-1" : "",
        )}
      >
        <p className="eyebrow">{product.category}</p>
        <div className="mt-1.5 flex items-start justify-between gap-3">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="font-display text-lg leading-snug link-underline"
          >
            {product.name}
          </Link>
          <span className="flex shrink-0 items-center gap-1 pt-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-accent text-accent" />
            {product.rating}
          </span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm">{formatINR(product.price)}</span>
          <span className="text-xs text-muted-foreground line-through">{formatINR(product.mrp)}</span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {product.colours.map((col) => (
            <span
              key={col.name}
              title={col.name}
              className="h-3.5 w-3.5 rounded-full ring-1 ring-border"
              style={{ backgroundColor: col.hex }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => addToCart(product, { size: quickSize, colour: product.colours[0]?.name })}
          disabled={!product.inStock}
          className="mt-4 w-full border border-foreground/20 py-2.5 text-[0.65rem] tracking-[0.25em] uppercase transition-colors hover:bg-foreground hover:text-primary-foreground disabled:opacity-40 sm:hidden"
        >
          Quick Add
        </button>
      </div>
    </div>
  );
}
