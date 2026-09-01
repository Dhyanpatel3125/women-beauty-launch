import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function CategoryCard({
  title,
  caption,
  image,
  to,
}: {
  title: string;
  caption: string;
  image: string;
  to: string;
}) {
  return (
    <Link
      to="/collections/$slug"
      params={{ slug: to }}
      className="group relative block overflow-hidden bg-secondary"
    >
      <div className="relative aspect-3/4 overflow-hidden">
        <img
          src={image}
          alt={`${title} collection — Women Beauty`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
          <h3 className="font-display text-2xl text-primary-foreground sm:text-3xl">{title}</h3>
          <p className="mt-1 max-w-[90%] text-xs text-primary-foreground/80">{caption}</p>
        </div>
        <span className="mt-4 inline-flex translate-y-2 items-center gap-2 text-[0.65rem] tracking-[0.25em] text-primary-foreground uppercase opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Explore <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
