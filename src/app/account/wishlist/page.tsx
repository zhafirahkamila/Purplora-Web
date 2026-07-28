"use client";
import * as React from "react";
import Link from "next/link";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import { getProductById } from "@/lib/data/products";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const ids = useWishlistStore((s) => s.ids);

  if (!mounted) return null;

  const products = ids
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (products.length === 0) {
    return (
      <EmptyState
        variant="wishlist"
        action={
          <Button asChild>
            <Link href="/shop">Discover pieces</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow mb-3">Saved</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Pieces you've held onto.
        </h1>
        <p className="mt-4 text-ink-muted">
          {products.length} {products.length === 1 ? "piece" : "pieces"} kept in
          your wishlist.
        </p>
      </header>
      <ProductGrid products={products} columns={3} />
    </div>
  );
}
