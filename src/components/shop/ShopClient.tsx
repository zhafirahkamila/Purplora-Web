"use client";
import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, Loader2 } from "lucide-react";
import type { Category } from "@/lib/types";
import * as productsApi from "@/lib/api/products";
import * as categoriesApi from "@/lib/api/categories";
import { useAsync } from "@/lib/hooks/useAsync";
import { FilterSidebar, type Filters } from "./FilterSidebar";
import { SortDropdown, type SortKey } from "./SortDropdown";
import { ProductGrid } from "./ProductGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

// Rough upper bound for the price slider. The actual product range is
// unknowable up front without a scan endpoint — this covers most Purplora
// pieces and gets clamped by the actual results below.
const PRICE_CAP = 2_000_000;

const SORT_MAP: Record<SortKey, { sortBy: string; sortDir: "asc" | "desc" }> = {
  newest: { sortBy: "created_at", sortDir: "desc" },
  "best-sellers": { sortBy: "created_at", sortDir: "desc" }, // no dedicated bestseller sort — falls back to newest
  "price-asc": { sortBy: "price", sortDir: "asc" },
  "price-desc": { sortBy: "price", sortDir: "desc" },
};

function parseFilters(sp: URLSearchParams): Filters {
  const categorySlugs = sp
    .get("categorySlug")
    ?.split(",")
    .filter(Boolean) ?? [];
  const collections = sp
    .get("collection")
    ?.split(",")
    .filter(Boolean) ?? [];
  const inStockOnly = sp.get("inStock") === "1";
  const maxRaw = Number(sp.get("maxPrice"));
  const priceMax = Number.isFinite(maxRaw) && maxRaw > 0 ? maxRaw : PRICE_CAP;
  return { categorySlugs, collections, inStockOnly, priceMax };
}

function serializeFilters(f: Filters): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.categorySlugs.length) sp.set("categorySlug", f.categorySlugs.join(","));
  if (f.collections.length) sp.set("collection", f.collections.join(","));
  if (f.inStockOnly) sp.set("inStock", "1");
  if (f.priceMax < PRICE_CAP) sp.set("maxPrice", String(f.priceMax));
  return sp;
}

export function ShopClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const spString = sp?.toString() ?? "";
  const [page, setPage] = React.useState(1);

  const filters = React.useMemo(
    () => parseFilters(new URLSearchParams(spString)),
    [spString]
  );
  const sort: SortKey = React.useMemo(() => {
    const s = sp?.get("sort");
    if (s === "newest" || s === "best-sellers" || s === "price-asc" || s === "price-desc")
      return s;
    return "newest";
  }, [sp]);
  const q = sp?.get("q") ?? "";

  // Reset to page 1 when filters/sort/query change. Setting state during
  // render (guarded by a change check) is the React 19 recommended pattern
  // for derived resets — avoids "setState in effect body".
  const [lastSpString, setLastSpString] = React.useState(spString);
  if (lastSpString !== spString) {
    setLastSpString(spString);
    setPage(1);
  }

  const categoriesQuery = useAsync<Category[]>(() => categoriesApi.list(), []);

  const productsQuery = useAsync(() => {
    const { sortBy, sortDir } = SORT_MAP[sort];
    const common = {
      page,
      limit: 12,
      sortBy,
      sortDir,
      minPrice: undefined,
      maxPrice: filters.priceMax < PRICE_CAP ? filters.priceMax : undefined,
      inStockOnly: filters.inStockOnly || undefined,
    };
    if (q) {
      return productsApi.search(q, common);
    }
    if (filters.categorySlugs.length === 1) {
      return productsApi.byCategory(filters.categorySlugs[0], common);
    }
    return productsApi.list({
      ...common,
      collection: filters.collections[0],
    });
  }, [
    spString,
    page,
    sort,
    q,
    filters.priceMax,
    filters.inStockOnly,
    filters.categorySlugs.join(","),
    filters.collections.join(","),
  ]);

  const data = productsQuery.data;
  const products = data?.rows ?? [];

  const updateSearchParams = (nextFilters: Filters, nextSort: SortKey) => {
    const params = serializeFilters(nextFilters);
    if (nextSort !== "newest") params.set("sort", nextSort);
    if (q) params.set("q", q);
    const s = params.toString();
    router.replace(s ? `/shop?${s}` : "/shop", { scroll: false });
  };

  const setFilters = (next: Filters) => updateSearchParams(next, sort);
  const setSort = (next: SortKey) => updateSearchParams(filters, next);
  const reset = () => router.replace("/shop", { scroll: false });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
      <div className="hidden lg:block sticky top-24 self-start">
        <FilterSidebar
          value={filters}
          categories={categoriesQuery.data ?? []}
          maxPrice={PRICE_CAP}
          onChange={setFilters}
          onReset={reset}
        />
      </div>

      <div>
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-line">
          <div className="text-sm text-ink-muted">
            {productsQuery.loading && !data ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.5} />
                Loading pieces…
              </span>
            ) : (
              <>
                <span className="text-ink font-medium">{data?.total ?? 0}</span>{" "}
                {data?.total === 1 ? "piece" : "pieces"}
                {q && ` matching "${q}"`}
              </>
            )}
          </div>
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-1" strokeWidth={1.5} />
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
                    categories={categoriesQuery.data ?? []}
                    maxPrice={PRICE_CAP}
                    onChange={setFilters}
                    onReset={reset}
                  />
                </div>
              </SheetContent>
            </Sheet>
            <SortDropdown value={sort} onChange={setSort} />
          </div>
        </div>

        {productsQuery.loading && !data ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5]" />
            ))}
          </div>
        ) : productsQuery.error ? (
          <div className="py-16 text-center">
            <p className="text-sm text-error mb-4">{productsQuery.error}</p>
            <Button variant="secondary" onClick={productsQuery.reload}>
              Try again
            </Button>
          </div>
        ) : products.length === 0 ? (
          <EmptyState
            variant="products"
            action={
              <Button variant="secondary" onClick={reset}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <>
            <ProductGrid products={products} columns={3} />
            {(data?.totalPages ?? 1) > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <span className="text-xs text-ink-muted uppercase tracking-[0.16em] tabular-nums">
                  Page {page} of {data?.totalPages ?? 1}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={page >= (data?.totalPages ?? 1)}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
