import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "New Arrivals", slug: "new-arrivals" },
  { label: "Kurtis", slug: "kurtis" },
  { label: "1-Piece", slug: "one-piece" },
  { label: "2-Piece Sets", slug: "two-piece" },
  { label: "Festive", slug: "festive" },
  { label: "Best Sellers", slug: "best-sellers" },
];

export function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, setCartOpen, setSearchOpen, wishlist } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !overlay;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          solid
            ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto grid max-w-[1500px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="-ml-1 lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className={cn("h-5 w-5", solid ? "text-foreground" : "text-primary-foreground")} />
            </button>
            <Link
              to="/"
              className={cn(
                "font-display truncate text-[1.15rem] tracking-[0.34em] uppercase transition-colors sm:text-[1.3rem]",
                solid ? "text-foreground" : "text-primary-foreground",
              )}
            >
              Women Beauty
            </Link>
          </div>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.slug}
                to="/collections/$slug"
                params={{ slug: item.slug }}
                className={cn(
                  "link-underline text-[0.68rem] tracking-[0.2em] uppercase transition-colors",
                  solid ? "text-foreground/80 hover:text-foreground" : "text-primary-foreground/90",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className={cn(
              "flex items-center justify-end gap-4 sm:gap-5",
              solid ? "text-foreground" : "text-primary-foreground",
            )}
          >
            <button type="button" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="h-[1.05rem] w-[1.05rem]" />
            </button>
            <Link to="/contact" aria-label="Account" className="hidden sm:block">
              <User className="h-[1.05rem] w-[1.05rem]" />
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="relative">
              <Heart className="h-[1.05rem] w-[1.05rem]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[0.55rem] text-accent-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label="Cart"
              className="relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="h-[1.05rem] w-[1.05rem]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[0.55rem] text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-60 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-foreground/30" onClick={() => setMenuOpen(false)} />
            <motion.nav
              className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-card px-7 py-6"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm tracking-[0.3em] uppercase">Menu</span>
                <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-10 flex flex-col gap-6">
                {NAV.map((item) => (
                  <Link
                    key={item.slug}
                    to="/collections/$slug"
                    params={{ slug: item.slug }}
                    onClick={() => setMenuOpen(false)}
                    className="group flex w-fit items-center gap-3 font-display text-2xl transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-2 hover:text-accent focus-visible:translate-x-2 focus-visible:text-accent focus-visible:outline-none"
                  >
                    <span className="h-px w-0 bg-accent transition-[width] duration-300 group-hover:w-5 group-focus-visible:w-5" />
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6 text-[0.7rem] tracking-[0.2em] uppercase">
                <Link
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                  className="w-fit transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                >
                  Our Story
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => setMenuOpen(false)}
                  className="w-fit transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                >
                  Wishlist
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="w-fit transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                >
                  Contact
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
