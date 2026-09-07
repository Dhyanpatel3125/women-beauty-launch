import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import p7 from "@/assets/p7.jpg";
import p8 from "@/assets/p8.jpg";
import catKurtis from "@/assets/cat-kurtis.jpg";
import catOnePiece from "@/assets/cat-onepiece.jpg";
import catTwoPiece from "@/assets/cat-twopiece.jpg";
import catFestive from "@/assets/cat-festive.jpg";

export type ColourOption = { name: string; hex: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  mrp: number;
  images: string[];
  colours: ColourOption[];
  rating: number;
  reviews: number;
  sizes: string[];
  fabric: string;
  occasion: string;
  sleeve: string;
  fit: string;
  care: string;
  comfort: string;
  description: string;
  tags: Array<"new" | "best" | "trending">;
  inStock: boolean;
  /** Live values from the inventory backend, when loaded. */
  stockTotal?: number;
  stockBySize?: Array<{ size: string; stock: number }>;
};


export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const FABRICS = ["Cotton", "Chanderi", "Linen", "Rayon", "Georgette", "Muslin"];
export const OCCASIONS = ["Everyday", "Workwear", "Festive", "Celebration", "Weekend"];
export const SLEEVES = ["Sleeveless", "Short Sleeve", "Three-Quarter", "Full Sleeve"];

export const COLOURS: ColourOption[] = [
  { name: "Ivory", hex: "#FFFDF8" },
  { name: "Cream", hex: "#F1E7D6" },
  { name: "Beige", hex: "#E0CFB6" },
  { name: "Dusty Rose", hex: "#B98276" },
  { name: "Terracotta", hex: "#A86452" },
  { name: "Sage", hex: "#A8B394" },
  { name: "Olive", hex: "#6E7449" },
  { name: "Wine", hex: "#6E2233" },
  { name: "Peach", hex: "#E8B79B" },
];

const c = (...names: string[]): ColourOption[] =>
  names.map((n) => COLOURS.find((x) => x.name === n) ?? { name: n, hex: "#F1E7D6" });

export const products: Product[] = [
  {
    id: "1",
    slug: "ivory-floral-kurti",
    name: "Ivory Floral Kurti",
    category: "Kurtis",
    categorySlug: "kurtis",
    price: 1899,
    mrp: 2499,
    images: [p1, catKurtis, p3],
    colours: c("Ivory", "Dusty Rose", "Sage"),
    rating: 4.8,
    reviews: 214,
    sizes: SIZES,
    fabric: "Cotton",
    occasion: "Everyday",
    sleeve: "Three-Quarter",
    fit: "Straight fit, true to size",
    care: "Machine wash cold, dry in shade, warm iron",
    comfort: "Breathable handloom cotton with a soft brushed finish",
    description:
      "A hand-blocked floral kurti in soft ivory cotton — the quiet everyday piece you will reach for through the week.",
    tags: ["new", "best"],
    inStock: true,
  },
  {
    id: "2",
    slug: "rose-garden-one-piece-dress",
    name: "Rose Garden 1-Piece Dress",
    category: "1-Piece",
    categorySlug: "one-piece",
    price: 2499,
    mrp: 3299,
    images: [p2, catOnePiece, p7],
    colours: c("Dusty Rose", "Peach", "Ivory"),
    rating: 4.7,
    reviews: 168,
    sizes: SIZES,
    fabric: "Rayon",
    occasion: "Weekend",
    sleeve: "Short Sleeve",
    fit: "Fit and flare, gathered waist",
    care: "Gentle machine wash, do not bleach",
    comfort: "Fluid rayon that moves beautifully and never clings",
    description:
      "A gathered-waist midi in rose garden print. One look, endless moments — from brunch to an evening walk.",
    tags: ["new", "trending"],
    inStock: true,
  },
  {
    id: "3",
    slug: "sage-everyday-kurti",
    name: "Sage Everyday Kurti",
    category: "Kurtis",
    categorySlug: "kurtis",
    price: 1499,
    mrp: 1999,
    images: [p3, p1],
    colours: c("Sage", "Olive", "Cream"),
    rating: 4.6,
    reviews: 132,
    sizes: SIZES,
    fabric: "Muslin",
    occasion: "Workwear",
    sleeve: "Three-Quarter",
    fit: "Relaxed A-line",
    care: "Machine wash cold, warm iron",
    comfort: "Airy double-layer muslin, ideal for long days",
    description:
      "Softly structured, quietly coloured — a sage muslin kurti built for the everyday rhythm of work and life.",
    tags: ["new", "best"],
    inStock: true,
  },
  {
    id: "4",
    slug: "beige-serenity-two-piece-set",
    name: "Beige Serenity 2-Piece Set",
    category: "2-Piece Sets",
    categorySlug: "two-piece",
    price: 3299,
    mrp: 4299,
    images: [p4, catTwoPiece],
    colours: c("Beige", "Cream", "Ivory"),
    rating: 4.9,
    reviews: 291,
    sizes: SIZES,
    fabric: "Chanderi",
    occasion: "Celebration",
    sleeve: "Three-Quarter",
    fit: "Straight kurta with wide palazzo",
    care: "Dry clean recommended",
    comfort: "Chanderi with a cotton lining for all-day ease",
    description:
      "A perfectly paired kurta and palazzo in warm beige chanderi, finished with fine tonal embroidery.",
    tags: ["new", "best", "trending"],
    inStock: true,
  },
  {
    id: "5",
    slug: "terracotta-printed-kurti",
    name: "Terracotta Printed Kurti",
    category: "Kurtis",
    categorySlug: "kurtis",
    price: 1799,
    mrp: 2299,
    images: [p5, p3],
    colours: c("Terracotta", "Wine", "Beige"),
    rating: 4.5,
    reviews: 98,
    sizes: SIZES,
    fabric: "Rayon",
    occasion: "Everyday",
    sleeve: "Three-Quarter",
    fit: "Straight fit with side slits",
    care: "Machine wash cold, dry in shade",
    comfort: "Lightweight rayon with a soft fall",
    description:
      "Warm terracotta with a fine tonal print — an easy kurti that carries colour without shouting.",
    tags: ["new", "trending"],
    inStock: true,
  },
  {
    id: "6",
    slug: "wine-festive-set",
    name: "Wine Festive Set",
    category: "Festive Wear",
    categorySlug: "festive",
    price: 4999,
    mrp: 6499,
    images: [p6, catFestive],
    colours: c("Wine", "Terracotta"),
    rating: 4.9,
    reviews: 342,
    sizes: SIZES,
    fabric: "Georgette",
    occasion: "Festive",
    sleeve: "Full Sleeve",
    fit: "Straight kurta, pant and dupatta",
    care: "Dry clean only",
    comfort: "Lined georgette that drapes without weight",
    description:
      "Deep wine georgette with gold zari detailing and a matching dupatta — made for the evenings you remember.",
    tags: ["new", "best"],
    inStock: true,
  },
  {
    id: "7",
    slug: "peach-bloom-dress",
    name: "Peach Bloom Dress",
    category: "1-Piece",
    categorySlug: "one-piece",
    price: 2699,
    mrp: 3499,
    images: [p7, p2],
    colours: c("Peach", "Ivory", "Dusty Rose"),
    rating: 4.6,
    reviews: 121,
    sizes: SIZES,
    fabric: "Georgette",
    occasion: "Celebration",
    sleeve: "Sleeveless",
    fit: "Flowy midi with a tie waist",
    care: "Hand wash, do not wring",
    comfort: "Soft lining, no scratch finishes",
    description:
      "A soft peach bloom midi with a tie waist — light, feminine and effortlessly festive.",
    tags: ["new", "trending"],
    inStock: true,
  },
  {
    id: "8",
    slug: "olive-comfort-co-ord",
    name: "Olive Comfort Co-ord",
    category: "Co-ord Sets",
    categorySlug: "two-piece",
    price: 2999,
    mrp: 3799,
    images: [p8, p4],
    colours: c("Olive", "Sage", "Beige"),
    rating: 4.7,
    reviews: 176,
    sizes: SIZES,
    fabric: "Linen",
    occasion: "Weekend",
    sleeve: "Three-Quarter",
    fit: "Oversized shirt with straight pants",
    care: "Machine wash cold, low tumble dry",
    comfort: "Washed linen that softens with every wear",
    description:
      "A washed-linen co-ord in deep olive. Wear it together, or apart — it works either way.",
    tags: ["new", "best", "trending"],
    inStock: true,
  },
  {
    id: "9",
    slug: "chanderi-cream-kurta-set",
    name: "Chanderi Cream Kurta Set",
    category: "Kurta Sets",
    categorySlug: "two-piece",
    price: 3899,
    mrp: 4999,
    images: [catTwoPiece, p4],
    colours: c("Cream", "Beige"),
    rating: 4.8,
    reviews: 204,
    sizes: SIZES,
    fabric: "Chanderi",
    occasion: "Festive",
    sleeve: "Three-Quarter",
    fit: "Straight kurta with straight pants",
    care: "Dry clean recommended",
    comfort: "Cotton-lined for comfort through long celebrations",
    description:
      "Cream chanderi with tonal thread work — understated festive dressing at its most graceful.",
    tags: ["best"],
    inStock: true,
  },
  {
    id: "10",
    slug: "ivory-chikankari-kurti",
    name: "Ivory Chikankari Kurti",
    category: "Kurtis",
    categorySlug: "kurtis",
    price: 2199,
    mrp: 2899,
    images: [catKurtis, p1],
    colours: c("Ivory", "Cream"),
    rating: 4.9,
    reviews: 388,
    sizes: SIZES,
    fabric: "Cotton",
    occasion: "Everyday",
    sleeve: "Three-Quarter",
    fit: "Relaxed straight",
    care: "Hand wash separately",
    comfort: "Fine hand-embroidered cotton, feather light",
    description:
      "Hand chikankari on ivory cotton — the most quietly luxurious piece in the wardrobe.",
    tags: ["best", "trending"],
    inStock: true,
  },
  {
    id: "11",
    slug: "dusty-rose-midi-dress",
    name: "Dusty Rose Midi Dress",
    category: "1-Piece",
    categorySlug: "one-piece",
    price: 2899,
    mrp: 3699,
    images: [catOnePiece, p2],
    colours: c("Dusty Rose", "Wine"),
    rating: 4.7,
    reviews: 156,
    sizes: SIZES,
    fabric: "Georgette",
    occasion: "Celebration",
    sleeve: "Full Sleeve",
    fit: "Smocked waist, flared skirt",
    care: "Dry clean recommended",
    comfort: "Smocked waist that moves with you",
    description:
      "A dusty rose midi with smocked waist and soft volume — dressed up or down with equal ease.",
    tags: ["best", "trending"],
    inStock: true,
  },
  {
    id: "12",
    slug: "festive-zari-kurta-set",
    name: "Festive Zari Kurta Set",
    category: "Festive Wear",
    categorySlug: "festive",
    price: 5499,
    mrp: 6999,
    images: [catFestive, p6],
    colours: c("Wine", "Terracotta", "Beige"),
    rating: 4.8,
    reviews: 267,
    sizes: SIZES,
    fabric: "Georgette",
    occasion: "Festive",
    sleeve: "Full Sleeve",
    fit: "Straight kurta with dupatta",
    care: "Dry clean only",
    comfort: "Lined bodice, soft inner finishes",
    description:
      "Fine zari borders and a sheer dupatta — a festive set that feels heirloom, not heavy.",
    tags: ["best"],
    inStock: false,
  },
];

export const collections = [
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    heading: "New Season, New Stories",
    description:
      "Fresh silhouettes, beautiful colours and effortless Indian style — the newest pieces from the Women Beauty atelier.",
    filter: (p: Product) => p.tags.includes("new"),
  },
  {
    slug: "best-sellers",
    title: "Best Sellers",
    heading: "Loved by Many",
    description:
      "The pieces our community keeps returning to — proven fits, favourite fabrics and colours that never tire.",
    filter: (p: Product) => p.tags.includes("best"),
  },
  {
    slug: "kurtis",
    title: "Kurtis",
    heading: "Effortless Everyday Elegance",
    description:
      "Hand-blocked prints, breathable cottons and quiet embroidery — kurtis made for real days.",
    filter: (p: Product) => p.categorySlug === "kurtis",
  },
  {
    slug: "one-piece",
    title: "1-Piece",
    heading: "One Look. Endless Moments.",
    description:
      "Dresses that need nothing else — fluid fabrics, gentle colour and shapes that flatter without effort.",
    filter: (p: Product) => p.categorySlug === "one-piece",
  },
  {
    slug: "two-piece",
    title: "2-Piece Sets",
    heading: "Perfectly Paired, Effortlessly Styled",
    description:
      "Kurta sets and co-ords cut to be worn together — or separated into a whole new look.",
    filter: (p: Product) => p.categorySlug === "two-piece",
  },
  {
    slug: "festive",
    title: "Festive Edit",
    heading: "Celebrate in Elegance",
    description:
      "Zari, georgette and deep jewel tones for the evenings that ask for something more.",
    filter: (p: Product) => p.categorySlug === "festive",
  },
];

export const getCollection = (slug: string) => collections.find((cl) => cl.slug === slug);

export const getCollectionProducts = (slug: string) => {
  const cl = getCollection(slug);
  return cl ? products.filter(cl.filter) : [];
};

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatINR = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const FREE_SHIPPING_THRESHOLD = 2999;
