import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/data/products";
import { useShop } from "@/lib/shop-store";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, cartTotal } = useShop();
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - cartTotal, 0);
  const progress = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="fixed inset-0 z-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-foreground/35" onClick={() => setCartOpen(false)} />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="font-display text-lg tracking-[0.2em] uppercase">Your Bag</h2>
              <button type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="border-b border-border px-6 py-4">
              <p className="text-xs text-muted-foreground">
                {remaining > 0
                  ? `You're ${formatINR(remaining)} away from free shipping.`
                  : "You've unlocked free shipping."}
              </p>
              <div className="mt-3 h-[3px] w-full bg-secondary">
                <motion.div
                  className="h-full bg-accent"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {cart.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="font-display text-xl">Your bag is empty.</p>
                  <button
                    type="button"
                    onClick={() => setCartOpen(false)}
                    className="mt-6 border border-foreground/20 px-6 py-3 text-[0.65rem] tracking-[0.25em] uppercase"
                  >
                    Continue shopping
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-4 py-5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-28 w-21 shrink-0 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to="/products/$slug"
                              params={{ slug: item.slug }}
                              onClick={() => setCartOpen(false)}
                              className="font-display text-base leading-snug"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              aria-label="Remove item"
                              onClick={() => removeFromCart(item.key)}
                              className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Size {item.size} · {item.colour}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-border">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1.5"
                                onClick={() => updateQty(item.key, item.qty - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center text-xs">{item.qty}</span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                className="px-2.5 py-1.5"
                                onClick={() => updateQty(item.key, item.qty + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm">{formatINR(item.price * item.qty)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-border px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="eyebrow">Subtotal</span>
                  <span>{formatINR(cartTotal)}</span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Taxes included. Shipping calculated at checkout.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="bg-foreground py-3.5 text-center text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
                  >
                    Checkout
                  </Link>
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="border border-foreground/20 py-3.5 text-center text-[0.65rem] tracking-[0.28em] uppercase transition-colors hover:bg-secondary"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
