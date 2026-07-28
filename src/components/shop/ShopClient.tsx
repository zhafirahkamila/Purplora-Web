"use client";
import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import type { Category, CollectionSlug, Product } from "@/lib/types";
import { PRODUCTS, priceRange } from "@/lib/data/products";
import { FilterSidebar, type Filters } from "./FilterSidebar";
import { SortDropdown, type SortKey } from "./SortDropdown";
import { ProductGrid } from "./ProductGrid";
import { EmptyState } from "@/components/common/EmptyState";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const ALL_CATEGORIES: Category[] = [
  "scarves",
  "photocards",
  "stickers",
  "acrylic",
  "keyrings",
  "limited",
];

const ALL_COLLECTIONS: CollectionSlug[] = [
  "signature",
  "seoul-atelier",
  "moon-heir",
  "muted-bloom",
  "amber-hour",
];

function parseFilters(sp: URLSearchParams, maxPrice: number): Filters {
  const cats = sp
    .get("category")
    ?.split(",")
    .filter((v): v is Category => ALL_CATEGORIES.includes(v as Category)) ?? [];
  const cols = sp
    .get("collection")
    ?.split(",")
    .filter((v): v is CollectionSlug =>
      ALL_COLLECTIONS.includes(v as CollectionSlug)
    ) ?? [];
  const inStock = sp.get("inStock") === "1";
  const priceMaxRaw = Number(sp.get("maxPrice"));
  const priceMax =
    !isNaN(priceMaxRaw) && priceMaxRaw > 0 ? priceMaxRaw : maxPrice;
  return { categories: cats, collections: cols, inStockOnly: inStock, priceMax };
}

function serializeFilters(f: Filters, maxPrice: number): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.categories.length) sp.set("category", f.categories.join(","));
  if (f.collections.length) sp.set("collection", f.collections.join(","));
  if (f.inStockOnly) sp.set("inStock", "1");
  if (f.priceMax < maxPrice) sp.set("maxPrice", String(f.priceMax));
  return sp;
}

function filterAndSort(
  products: Product[],
  filters: Filters,
  sort: SortKey,
  q: string,
  newOnly: boolean
): Product[] {
  let list = [...products];
  if (filters.categories.length)
    list = list.filter((p) => filters.categories.includes(p.category));
  if (filters.collections.length)
    list = list.filter(
      (p) => p.collection && filters.collections.includes(p.collection)
    );
  if (filters.inStockOnly) list = list.filter((p) => p.stock > 0);
  list = list.filter((p) => p.price <= filters.priceMax);
  if (newOnly) list = list.filter((p) => p.isNew);
  if (q) {
    const query = q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.subtitle?.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query))
    );
  }
  switch (sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "best-sellers":
      list.sort(
        (a, b) => Number(!!b.isBestSeller) - Number(!!a.isBestSeller)
      );
      break;
    case "newest":
    default:
      list.sort((a, b) => (a.releasedAt < b.releasedAt ? 1 : -1));
  }
  return list;
}

export function ShopClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const { max } = React.useMemo(() => priceRange(), []);

  const filters = React.useMemo(
    () => parseFilters(new URLSearchParams(sp?.toString() ?? ""), max),
    [sp, max]
  );
  const sort: SortKey = React.useMemo(() => {
    const s = sp?.get("sort");
    if (
      s === "newest" ||
      s === "best-sellers" ||
      s === "price-asc" ||
      s === "price-desc"
    )
      return s;
    return "newest";
  }, [sp]);
  const q = sp?.get("q") ?? "";
  const newOnly = sp?.get("filter") === "new";

  const products = React.useMemo(
    () => filterAndSort(PRODUCTS, filters, sort, q, newOnly),
    [filters, sort, q, newOnly]
  );

  const setFilters = (next: Filters) => {
    const params = serializeFilters(next, max);
    if (sort !== "newest") params.set("sort", sort);
    if (q) params.set("q", q);
    if (newOnly) params.set("filter", "new");
    const s = params.toString();
    router.replace(s ? `/shop?${s}` : "/shop", { scroll: false });
  };

  const setSort = (next: SortKey) => {
    const params = serializeFilters(filters, max);
    if (next !== "newest") params.set("sort", next);
    if (q) params.set("q", q);
    if (newOnly) params.set("filter", "new");
    const s = params.toString();
    router.replace(s ? `/shop?${s}` : "/shop", { scroll: false });
  };

  const reset = () => {
    router.replace("/shop", { scroll: false });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
      {/* Desktop sidebar */}
      <div className="hidden lg:block sticky top-24 self-start">
        <FilterSidebar value={filters} onChange={setFilters} onReset={reset} />
      </div>

      <div>
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-line">
          <div className="text-sm text-ink-muted">
            <span className="text-ink font-medium">{products.length}</span>{" "}
            {products.length === 1 ? "piece" : "pieces"}
            {q && ` matching “${q}”`}
          </div>
          <div className="flex items-center gap-4">
            {/* Mobile filter trigger */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden"
                >
                  <SlidersHorizontal
                    className="h-4 w-4 mr-1"
                    strokeWidth={1.5}
                  />
                  Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <SheetHeader>
                  <SheetTitle>Refine</SheetTitle>
                </SheetHeader>
                <div className="px-6 py-4 overflow-y-auto">
                  <FilterSidebar
                    value={filters}
                    onChange={setFilters}
                    onReset={reset}
                  />
                </div>
              </SheetContent>
            </Sheet>
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <EmptyState
            variant="products"
            action={
              <Button variant="secondary" onClick={reset}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <ProductGrid products={products} columns={3} />
        )}
      </div>
    </div>
  );
}
