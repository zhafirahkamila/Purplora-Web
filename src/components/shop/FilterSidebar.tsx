"use client";
import * as React from "react";
import { X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatIDR } from "@/lib/format";
import type { Category, CollectionSlug } from "@/lib/types";
import { COLLECTIONS } from "@/lib/data/collections";
import { priceRange } from "@/lib/data/products";
import { cn } from "@/lib/cn";

export type Filters = {
  categories: Category[];
  collections: CollectionSlug[];
  inStockOnly: boolean;
  priceMax: number;
};

type Props = {
  value: Filters;
  onChange: (next: Filters) => void;
  onReset: () => void;
  className?: string;
};

const CATEGORY_LABELS: Record<Category, string> = {
  scarves: "Scarves",
  photocards: "Photocards",
  stickers: "Stickers",
  acrylic: "Acrylic",
  keyrings: "Keyrings",
  limited: "Limited",
};

const CATS: Category[] = [
  "scarves",
  "photocards",
  "stickers",
  "acrylic",
  "keyrings",
  "limited",
];

export function FilterSidebar({ value, onChange, onReset, className }: Props) {
  const { max: maxPrice } = priceRange();
  const [local, setLocal] = React.useState(value.priceMax);
  React.useEffect(() => setLocal(value.priceMax), [value.priceMax]);

  const toggleCategory = (c: Category) => {
    onChange({
      ...value,
      categories: value.categories.includes(c)
        ? value.categories.filter((x) => x !== c)
        : [...value.categories, c],
    });
  };
  const toggleCollection = (s: CollectionSlug) => {
    onChange({
      ...value,
      collections: value.collections.includes(s)
        ? value.collections.filter((x) => x !== s)
        : [...value.collections, s],
    });
  };

  const activeCount =
    value.categories.length +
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
        <ul className="space-y-3">
          {CATS.map((c) => (
            <li key={c} className="flex items-center gap-3">
              <Checkbox
                id={`cat-${c}`}
                checked={value.categories.includes(c)}
                onCheckedChange={() => toggleCategory(c)}
              />
              <label
                htmlFor={`cat-${c}`}
                className="text-sm text-ink hover:text-plum transition-colors cursor-pointer"
              >
                {CATEGORY_LABELS[c]}
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup label="Collection">
        <ul className="space-y-3">
          {COLLECTIONS.map((col) => (
            <li key={col.slug} className="flex items-center gap-3">
              <Checkbox
                id={`col-${col.slug}`}
                checked={value.collections.includes(col.slug)}
                onCheckedChange={() => toggleCollection(col.slug)}
              />
              <label
                htmlFor={`col-${col.slug}`}
                className="text-sm text-ink hover:text-plum transition-colors cursor-pointer"
              >
                {col.name}
              </label>
            </li>
          ))}
        </ul>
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
            <span className="text-ink">
              Up to {formatIDR(local)}
            </span>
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
