"use client";
import * as React from "react";
import { X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatIDR } from "@/lib/format";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/cn";

export type Filters = {
  categorySlugs: string[];
  collections: string[];
  inStockOnly: boolean;
  priceMax: number;
};

type Props = {
  value: Filters;
  categories: Category[];
  maxPrice: number;
  onChange: (next: Filters) => void;
  onReset: () => void;
  className?: string;
};

export function FilterSidebar({
  value,
  categories,
  maxPrice,
  onChange,
  onReset,
  className,
}: Props) {
  const [local, setLocal] = React.useState(value.priceMax);
  // Sync local slider state when the committed filter value changes from
  // outside (URL/params reset). Setting state during render is the React 19
  // recommended pattern for prop-derived state.
  const [lastPropMax, setLastPropMax] = React.useState(value.priceMax);
  if (lastPropMax !== value.priceMax) {
    setLastPropMax(value.priceMax);
    setLocal(value.priceMax);
  }

  const toggleCategory = (slug: string) => {
    onChange({
      ...value,
      categorySlugs: value.categorySlugs.includes(slug)
        ? value.categorySlugs.filter((x) => x !== slug)
        : [...value.categorySlugs, slug],
    });
  };

  const activeCount =
    value.categorySlugs.length +
    value.collections.length +
    (value.inStockOnly ? 1 : 0) +
    (value.priceMax < maxPrice ? 1 : 0);

  return (
    <aside className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-8">
        <div className="eyebrow">Refine {activeCount > 0 && `· ${activeCount}`}</div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-plum hover:text-plum-700 uppercase tracking-[0.16em] inline-flex items-center gap-1"
          >
            <X className="h-3 w-3" strokeWidth={1.5} />
            Clear
          </button>
        )}
      </div>

      <FilterGroup label="Category">
        {categories.length === 0 ? (
          <p className="text-xs text-ink-muted">Loading…</p>
        ) : (
          <ul className="space-y-3">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center gap-3">
                <Checkbox
                  id={`cat-${c.slug}`}
                  checked={value.categorySlugs.includes(c.slug)}
                  onCheckedChange={() => toggleCategory(c.slug)}
                />
                <label
                  htmlFor={`cat-${c.slug}`}
                  className="text-sm text-ink hover:text-plum transition-colors cursor-pointer"
                >
                  {c.name}
                </label>
              </li>
            ))}
          </ul>
        )}
      </FilterGroup>

      <FilterGroup label="Availability">
        <div className="flex items-center gap-3">
          <Checkbox
            id="in-stock"
            checked={value.inStockOnly}
            onCheckedChange={(v) =>
              onChange({ ...value, inStockOnly: Boolean(v) })
            }
          />
          <Label
            htmlFor="in-stock"
            className="!m-0 !normal-case !tracking-normal !text-sm !text-ink !font-normal cursor-pointer"
          >
            In stock only
          </Label>
        </div>
      </FilterGroup>

      <FilterGroup label="Price">
        <div className="pt-2 pr-2">
          <Slider
            min={0}
            max={maxPrice}
            step={50000}
            value={[local]}
            onValueChange={(v) => setLocal(v[0])}
            onValueCommit={(v) => onChange({ ...value, priceMax: v[0] })}
          />
          <div className="flex items-center justify-between mt-4 text-xs text-ink-muted tabular-nums">
            <span>{formatIDR(0)}</span>
            <span className="text-ink">Up to {formatIDR(local)}</span>
          </div>
        </div>
      </FilterGroup>

      <Button
        variant="outline"
        className="w-full mt-2 md:hidden"
        onClick={() => onChange(value)}
      >
        Apply filters
      </Button>
    </aside>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line py-6">
      <div className="eyebrow mb-4">{label}</div>
      {children}
    </div>
  );
}
