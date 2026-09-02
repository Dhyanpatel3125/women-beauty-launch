import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const ref = useRef<HTMLDivElement>(null);
  const active = images[index] ?? images[0]!;

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setOrigin(
      `${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`,
    );
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:gap-6">
      <div
        ref={ref}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
        className="relative aspect-4/5 flex-1 overflow-hidden bg-secondary/60"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={active}
            alt={alt}
            width={800}
            height={1000}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transformOrigin: origin, transform: zoom ? "scale(1.6)" : "scale(1)" }}
          />
        </AnimatePresence>
        <span className="pointer-events-none absolute bottom-4 left-4 bg-background/80 px-3 py-1.5 text-[0.6rem] tracking-[0.2em] uppercase backdrop-blur-sm">
          {index + 1} / {images.length}
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto hide-scrollbar lg:w-24 lg:flex-col lg:overflow-visible">
        {images.map((img, i) => (
          <button
            key={img + i}
            type="button"
            aria-label={`View image ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "aspect-4/5 w-20 shrink-0 overflow-hidden bg-secondary transition-opacity lg:w-full",
              i === index ? "ring-1 ring-foreground" : "opacity-70 hover:opacity-100",
            )}
          >
            <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
