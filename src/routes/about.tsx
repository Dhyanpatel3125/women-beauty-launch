import { createFileRoute, Link } from "@tanstack/react-router";
import storyImg from "@/assets/story.jpg";
import ctaImg from "@/assets/cta.jpg";
import { MaskReveal, Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Women Beauty" },
      {
        name: "description",
        content:
          "Women Beauty designs contemporary Indian womenswear in Jaipur — thoughtful silhouettes, honest fabrics and comfort first.",
      },
      { property: "og:title", content: "Our Story — Women Beauty" },
      {
        property: "og:description",
        content: "Contemporary Indian womenswear, designed to feel like you.",
      },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  {
    title: "Thoughtfully Designed",
    body: "Every silhouette begins on paper and is fitted on real bodies across six sizes before it reaches you.",
  },
  {
    title: "Comfort First",
    body: "Breathable cottons, soft linings and finishes that never scratch — comfort is a design decision, not an afterthought.",
  },
  {
    title: "Made for Every Occasion",
    body: "From a working Tuesday to a festive evening, our pieces move with the rhythm of your days.",
  },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-24">
        <MaskReveal>
          <img
            src={storyImg}
            alt="Woman in cream linen kurti by a sunlit window"
            width={1008}
            height={1264}
            loading="lazy"
            className="aspect-4/5 w-full object-cover"
          />
        </MaskReveal>
        <Reveal>
          <p className="eyebrow">The Women Beauty Story</p>
          <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
            Made to Feel Like You.
          </h1>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              At Women Beauty, we believe everyday fashion should feel effortless, beautiful and
              uniquely yours. We bring together contemporary silhouettes, graceful details and the
              timeless charm of Indian fashion.
            </p>
            <p>
              We began in a small studio in Jaipur with a handful of block-printed kurtis and one
              idea — that quiet, well-made clothing deserves a place in every wardrobe. Today we
              work with artisan clusters across Rajasthan and Gujarat, printing, embroidering and
              finishing each piece in small runs.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-20 lg:grid-cols-3 lg:px-10">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <span className="text-accent">✦</span>
              <h2 className="mt-4 font-display text-2xl">{p.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative">
        <img
          src={ctaImg}
          alt="Two women in cream ethnic wear walking through warm architecture"
          width={1920}
          height={1088}
          loading="lazy"
          className="h-[55svh] min-h-[380px] w-full object-cover"
        />
        <div className="absolute inset-0 bg-[oklch(0.966_0.014_84/0.72)]" />
        <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl">Elegance, Made for You.</h2>
            <Link
              to="/collections"
              className="mt-8 inline-block bg-foreground px-10 py-4 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase"
            >
              Shop All Collections
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
