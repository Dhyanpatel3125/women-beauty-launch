import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import heroImg from "@/assets/hero.jpg";
import storyImg from "@/assets/story.jpg";
import ctaImg from "@/assets/cta.jpg";
import catKurtis from "@/assets/cat-kurtis.jpg";
import catOnePiece from "@/assets/cat-onepiece.jpg";
import catTwoPiece from "@/assets/cat-twopiece.jpg";
import catFestive from "@/assets/cat-festive.jpg";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { MaskReveal, Reveal, luxeEase } from "@/components/Reveal";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Women Beauty — Elegance, Made for You. | Indian Womenswear" },
      {
        name: "description",
        content:
          "Discover timeless kurtis, effortless dresses and beautiful 2-piece sets. Premium contemporary Indian womenswear from Women Beauty.",
      },
      { property: "og:title", content: "Women Beauty — Elegance, Made for You." },
      {
        property: "og:description",
        content:
          "Timeless kurtis, effortless dresses and beautiful sets designed for every moment.",
      },
    ],
  }),
  component: Home,
});

const CATEGORIES = [
  { title: "Kurtis", caption: "Effortless everyday elegance", image: catKurtis, to: "kurtis" },
  { title: "1-Piece", caption: "One look. Endless moments.", image: catOnePiece, to: "one-piece" },
  {
    title: "2-Piece Sets",
    caption: "Perfectly paired, effortlessly styled",
    image: catTwoPiece,
    to: "two-piece",
  },
  { title: "Festive Edit", caption: "Celebrate in elegance", image: catFestive, to: "festive" },
];

const TABS = [
  { key: "new", label: "New Arrivals" },
  { key: "best", label: "Best Sellers" },
  { key: "trending", label: "Trending" },
] as const;

const FEATURES = ["Thoughtfully Designed", "Comfort First", "Made for Every Occasion"];
const TRUST = ["Secure Payments", "Easy Returns", "Quality Checked", "Reliable Delivery"];

function Home() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("new");
  const tabProducts = products.filter((p) => p.tags.includes(tab)).slice(0, 8);

  return (
    <>
      {/* SLIDE 01 — HERO */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden">
        <motion.img
          src={heroImg}
          alt="Woman in an ivory embroidered kurta set in soft daylight — Women Beauty"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: luxeEase }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.245_0.009_65/0.62)] via-[oklch(0.245_0.009_65/0.18)] to-[oklch(0.245_0.009_65/0.35)]" />

        <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-16 lg:px-10 lg:pb-24">
          <div className="max-w-2xl overflow-hidden">
            <motion.p
              className="eyebrow text-primary-foreground/75"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Women Beauty
            </motion.p>
            <motion.h1
              className="mt-4 font-display text-[2.85rem] leading-[1.02] text-primary-foreground sm:text-6xl lg:text-7xl"
              initial={reduce ? { opacity: 0 } : { y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.65, ease: luxeEase }}
            >
              Elegance, Made for You.
            </motion.h1>
            <motion.p
              className="mt-5 max-w-lg text-sm leading-relaxed text-primary-foreground/85 sm:text-base"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.15, ease: luxeEase }}
            >
              Discover timeless kurtis, effortless dresses and beautiful sets designed for every
              moment.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5, ease: luxeEase }}
            >
              <Link
                to="/collections/$slug"
                params={{ slug: "new-arrivals" }}
                className="bg-[oklch(0.993_0.006_92)] px-8 py-4 text-center text-[0.65rem] tracking-[0.28em] text-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                Shop New Arrivals
              </Link>
              <Link
                to="/collections"
                className="border border-primary-foreground/50 px-8 py-4 text-center text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-primary-foreground hover:text-foreground"
              >
                Explore Collection
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SLIDE 02 — SHOP BY CATEGORY */}
      <section className="mx-auto max-w-[1500px] px-5 py-20 lg:px-10 lg:py-32">
        <Reveal>
          <p className="eyebrow">Shop by category</p>
          <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Discover Your Style</h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              From everyday elegance to special occasions.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.to} delay={i * 0.08}>
              <CategoryCard {...c} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SLIDE 03 — NEW ARRIVALS */}
      <section className="border-y border-border bg-card/60">
        <div className="mx-auto max-w-[1500px] px-5 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <p className="eyebrow">The edit</p>
            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                  New Season, New Stories
                </h2>
                <p className="mt-3 max-w-md text-sm text-muted-foreground">
                  Fresh silhouettes, beautiful colours and effortless Indian style.
                </p>
              </div>
              <div className="flex flex-wrap gap-6">
                {TABS.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className="relative pb-2 text-[0.68rem] tracking-[0.2em] uppercase transition-colors"
                  >
                    <span className={tab === t.key ? "text-foreground" : "text-muted-foreground"}>
                      {t.label}
                    </span>
                    {tab === t.key && (
                      <motion.span
                        layoutId="tab-underline"
                        className="absolute inset-x-0 bottom-0 h-px bg-foreground"
                        transition={{ duration: 0.5, ease: luxeEase }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: luxeEase }}
            className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:grid-cols-3 xl:grid-cols-4"
          >
            {tabProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>

          <div className="mt-14 text-center">
            <Link
              to="/collections/$slug"
              params={{ slug: "new-arrivals" }}
              className="inline-flex items-center gap-3 border border-foreground/20 px-9 py-4 text-[0.65rem] tracking-[0.28em] uppercase transition-colors hover:bg-foreground hover:text-primary-foreground"
            >
              View all pieces <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SLIDE 04 — THE STORY */}
      <section className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-32">
        <MaskReveal className="overflow-hidden">
          <img
            src={storyImg}
            alt="Woman in cream linen kurti seated by a sunlit window — the Women Beauty story"
            width={1008}
            height={1264}
            loading="eager"
            decoding="async"
            className="aspect-4/5 w-full object-cover"
          />
        </MaskReveal>

        <div>
          <Reveal>
            <p className="eyebrow">The Women Beauty Story</p>
            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
              Made to Feel Like You.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              At Women Beauty, we believe everyday fashion should feel effortless, beautiful and
              uniquely yours. We bring together contemporary silhouettes, graceful details and the
              timeless charm of Indian fashion.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f} delay={0.15 + i * 0.12}>
                <li className="flex items-center gap-4 border-b border-border pb-4">
                  <span className="text-accent">✦</span>
                  <span className="text-sm tracking-[0.06em]">{f}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.5}>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-3 text-[0.65rem] tracking-[0.28em] uppercase link-underline"
            >
              Our Story <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SLIDE 05 — FINAL CTA */}
      <section className="relative overflow-hidden">
        <img
          src={ctaImg}
          alt="Two women in cream and beige ethnic wear walking through warm minimal architecture"
          width={1920}
          height={1088}
          loading="lazy"
          decoding="async"
          className="h-[70svh] min-h-[460px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-[oklch(0.966_0.014_84/0.72)]" />
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <Reveal className="max-w-2xl text-center">
            <h2 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Your Next Favourite Outfit Is Waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm text-muted-foreground sm:text-base">
              Explore Women Beauty's latest collection and find something that feels unmistakably
              you.
            </p>
            <Link
              to="/collections"
              className="mt-9 inline-block bg-foreground px-10 py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
            >
              Shop All Collections
            </Link>
            <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[0.65rem] tracking-[0.18em] text-foreground/70 uppercase">
              {TRUST.map((t) => (
                <li key={t}>✓ {t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
