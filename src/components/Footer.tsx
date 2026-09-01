import { Link } from "@tanstack/react-router";
import { Newsletter } from "@/components/Newsletter";

const SHOP = [
  { label: "New Arrivals", slug: "new-arrivals" },
  { label: "Kurtis", slug: "kurtis" },
  { label: "1-Piece", slug: "one-piece" },
  { label: "2-Piece Sets", slug: "two-piece" },
  { label: "Festive Wear", slug: "festive" },
  { label: "Best Sellers", slug: "best-sellers" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/45">
      <div className="mx-auto max-w-[1500px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr_1.4fr]">
          <div>
            <p className="font-display text-xl tracking-[0.34em] uppercase">Women Beauty</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Elegance, made for you. Contemporary Indian womenswear designed in Jaipur and made to
              be lived in.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className="eyebrow">Shop</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {SHOP.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/collections/$slug"
                      params={{ slug: s.slug }}
                      className="transition-colors hover:text-foreground"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Help</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {["Contact Us", "Shipping", "Returns", "Size Guide", "FAQs"].map((l) => (
                  <li key={l}>
                    <Link to="/contact" className="transition-colors hover:text-foreground">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">About</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {["Our Story", "Our Craft", "Journal"].map((l) => (
                  <li key={l}>
                    <Link to="/about" className="transition-colors hover:text-foreground">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Follow</p>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {["Instagram", "Facebook", "Pinterest"].map((l) => (
                  <li key={l}>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Newsletter />
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-7 text-[0.68rem] tracking-[0.14em] text-muted-foreground uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Women Beauty. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms</Link>
            <Link to="/contact">Shipping Policy</Link>
            <Link to="/contact">Return Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
