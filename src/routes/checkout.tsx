import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/data/products";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Women Beauty" },
      { name: "description", content: "Secure checkout for your Women Beauty order." },
      { property: "og:title", content: "Checkout — Women Beauty" },
      { property: "og:description", content: "A simple, secure Women Beauty checkout." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const FIELDS = [
  { id: "name", label: "Full name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email" },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { id: "address", label: "Address", type: "text", autoComplete: "street-address" },
  { id: "city", label: "City", type: "text", autoComplete: "address-level2" },
  { id: "pincode", label: "Pincode", type: "text", autoComplete: "postal-code" },
];

function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useShop();
  const [placed, setPlaced] = useState(false);
  const [payment, setPayment] = useState("upi");
  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : 99;

  if (placed) {
    return (
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent">
          <Check className="h-6 w-6 text-accent-foreground" />
        </div>
        <h1 className="mt-8 font-display text-4xl">Thank you.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Your order is confirmed. A confirmation email with tracking details is on its way.
        </p>
        <Link
          to="/collections"
          className="mt-9 inline-block bg-foreground px-9 py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <h1 className="font-display text-3xl">Your bag is empty.</h1>
        <Link
          to="/collections"
          className="mt-8 inline-block border border-foreground/20 px-9 py-4 text-[0.65rem] tracking-[0.28em] uppercase"
        >
          Shop collections
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 lg:px-10 lg:py-20">
      <h1 className="font-display text-4xl">Checkout</h1>
      <form
        className="mt-10 grid gap-14 lg:grid-cols-[1fr_360px]"
        onSubmit={(e) => {
          e.preventDefault();
          clearCart();
          setPlaced(true);
        }}
      >
        <div>
          <h2 className="eyebrow">Delivery details</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.id} className={f.id === "address" ? "sm:col-span-2" : ""}>
                <label htmlFor={f.id} className="eyebrow">
                  {f.label}
                </label>
                <input
                  id={f.id}
                  type={f.type}
                  required
                  autoComplete={f.autoComplete}
                  className="mt-2 w-full border-b border-foreground/25 bg-transparent py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
            ))}
          </div>

          <h2 className="eyebrow mt-12">Payment</h2>
          <div className="mt-5 space-y-3">
            {[
              { id: "upi", label: "UPI" },
              { id: "card", label: "Credit / Debit Card" },
              { id: "cod", label: "Cash on Delivery" },
            ].map((p) => (
              <label
                key={p.id}
                className="flex cursor-pointer items-center gap-3 border border-border px-5 py-4 text-sm"
              >
                <input
                  type="radio"
                  name="payment"
                  value={p.id}
                  checked={payment === p.id}
                  onChange={() => setPayment(p.id)}
                  className="accent-[oklch(0.572_0.083_40)]"
                />
                {p.label}
              </label>
            ))}
          </div>
        </div>

        <aside className="h-fit border border-border p-7 lg:sticky lg:top-28">
          <h2 className="eyebrow">Your order</h2>
          <ul className="mt-5 space-y-4">
            {cart.map((i) => (
              <li key={i.key} className="flex gap-4">
                <img src={i.image} alt={i.name} loading="lazy" className="h-20 w-16 object-cover" />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="truncate">{i.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {i.size} · {i.colour} · Qty {i.qty}
                  </p>
                </div>
                <span className="text-sm">{formatINR(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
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
          <button
            type="submit"
            className="mt-7 w-full bg-foreground py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
          >
            Place order
          </button>
          <p className="mt-4 text-center text-[0.6rem] tracking-[0.15em] text-muted-foreground uppercase">
            ✓ Secure payments · ✓ Easy returns
          </p>
        </aside>
      </form>
    </div>
  );
}
