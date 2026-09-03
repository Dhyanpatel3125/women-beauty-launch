import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/data/products";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — Women Beauty" },
      { name: "description", content: "Review the pieces in your Women Beauty shopping bag." },
      { property: "og:title", content: "Your Bag — Women Beauty" },
      { property: "og:description", content: "Review your Women Beauty selection before checkout." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal } = useShop();
  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : 99;

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 lg:px-10 lg:py-20">
      <h1 className="font-display text-4xl">Your Bag</h1>

      {cart.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-2xl">Nothing here yet.</p>
          <Link
            to="/collections"
            className="mt-8 inline-block bg-foreground px-9 py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase"
          >
            Shop collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-border border-y border-border">
            {cart.map((item) => (
              <li key={item.key} className="flex gap-5 py-6">
                <img src={item.image} alt={item.name} loading="lazy" className="h-40 w-32 shrink-0 object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <Link to="/products/$slug" params={{ slug: item.slug }} className="font-display text-xl">
                      {item.name}
                    </Link>
                    <button type="button" aria-label="Remove" onClick={() => removeFromCart(item.key)}>
                      <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Size {item.size} · {item.colour}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center border border-border">
                      <button type="button" aria-label="Decrease" className="px-3 py-2" onClick={() => updateQty(item.key, item.qty - 1)}>
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-7 text-center text-xs">{item.qty}</span>
                      <button type="button" aria-label="Increase" className="px-3 py-2" onClick={() => updateQty(item.key, item.qty + 1)}>
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm">{formatINR(item.price * item.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-border p-7 lg:sticky lg:top-28">
            <h2 className="eyebrow">Order Summary</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>{formatINR(cartTotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd>{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base">
                <dt>Total</dt>
                <dd>{formatINR(cartTotal + shipping)}</dd>
              </div>
            </dl>
            <Link
              to="/checkout"
              className="mt-7 block bg-foreground py-4 text-center text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
            >
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
