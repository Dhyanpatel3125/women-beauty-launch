import { Check } from "lucide-react";
import { COLOURS, FABRICS, OCCASIONS, SIZES, SLEEVES, formatINR, products } from "@/data/products";
import { emptyFilters, type Filters } from "@/lib/filters";
import { cn } from "@/lib/utils";

const CATEGORIES = Array.from(new Set(products.map((p) => p.category)));

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-border pb-6">
      <p className="eyebrow">{title}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function CheckRow({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <span
        className={cn(
          "grid h-4 w-4 shrink-0 place-items-center border transition-colors",
          active ? "border-foreground bg-foreground" : "border-foreground/30",
        )}
      >
        {active && <Check className="h-3 w-3 text-primary-foreground" />}
      </span>
      <span className={cn(active && "text-foreground")}>{label}</span>
    </button>
  );
}

export function FilterPanel({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (f: Filters) => void;
}) {
  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg">Filters</p>
        <button
          type="button"
          onClick={() => onChange(emptyFilters)}
          className="text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          Clear all
        </button>
      </div>

      <Group title="Category">
        {CATEGORIES.map((c) => (
          <CheckRow
            key={c}
            label={c}
            active={filters.category.includes(c)}
            onClick={() => set("category", toggle(filters.category, c))}
          />
        ))}
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => set("size", toggle(filters.size, s))}
              className={cn(
                "min-w-11 border px-3 py-2 text-xs tracking-[0.1em] transition-colors",
                filters.size.includes(s)
                  ? "border-foreground bg-foreground text-primary-foreground"
                  : "border-border hover:border-foreground/50",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </Group>

      <Group title="Colour">
        <div className="flex flex-wrap gap-3">
          {COLOURS.map((c) => {
            const active = filters.colour.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={c.name}
                onClick={() => set("colour", toggle(filters.colour, c.name))}
                className={cn(
                  "h-7 w-7 rounded-full ring-1 transition-all",
                  active ? "ring-2 ring-foreground ring-offset-2" : "ring-border",
                )}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </Group>

      <Group title={`Price · up to ${formatINR(filters.maxPrice)}`}>
        <input
          type="range"
          min={1000}
          max={8000}
          step={100}
          value={filters.maxPrice}
          onChange={(e) => set("maxPrice", Number(e.target.value))}
          aria-label="Maximum price"
          className="w-full accent-[oklch(0.572_0.083_40)]"
        />
      </Group>

      <Group title="Fabric">
        {FABRICS.map((f) => (
          <CheckRow
            key={f}
            label={f}
            active={filters.fabric.includes(f)}
            onClick={() => set("fabric", toggle(filters.fabric, f))}
          />
        ))}
      </Group>

      <Group title="Occasion">
        {OCCASIONS.map((o) => (
          <CheckRow
            key={o}
            label={o}
            active={filters.occasion.includes(o)}
            onClick={() => set("occasion", toggle(filters.occasion, o))}
          />
        ))}
      </Group>

      <Group title="Sleeve">
        {SLEEVES.map((s) => (
          <CheckRow
            key={s}
            label={s}
            active={filters.sleeve.includes(s)}
            onClick={() => set("sleeve", toggle(filters.sleeve, s))}
          />
        ))}
      </Group>

      <div>
        <CheckRow
          label="In stock only"
          active={filters.inStockOnly}
          onClick={() => set("inStockOnly", !filters.inStockOnly)}
        />
      </div>
    </div>
  );
}
