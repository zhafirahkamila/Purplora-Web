"use client";
import * as React from "react";
import Link from "next/link";
import { Heart, X } from "lucide-react";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/common/SafeImage";
import { PriceTag } from "@/components/common/PriceTag";
import { toast } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api/client";

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);
  const loading = useWishlistStore((s) => s.loading);
  const remove = useWishlistStore((s) => s.remove);

  const drop = async (productId: number) => {
    try {
      await remove(productId);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't remove item.";
      toast({ title: message, variant: "error" });
    }
  };

  if (loading && items.length === 0) {
    return (
      <div className="py-16 text-center text-ink-muted text-sm">
        Loading your wishlist…
      </div>
    );
  }

  if (items.length === 0) {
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
          Pieces you&apos;ve held onto.
        </h1>
        <p className="mt-4 text-ink-muted">
          {items.length} {items.length === 1 ? "piece" : "pieces"} kept in your
          wishlist.
        </p>
      </header>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {items.map((item) => {
          const href = item.slug ? `/shop/${item.slug}` : "/shop";
          return (
            <li
              key={item.id}
              className="group relative rounded-[18px] border border-line bg-white overflow-hidden"
            >
              <button
                type="button"
                aria-label="Remove from wishlist"
                onClick={() => drop(item.productId)}
                className="absolute top-3 right-3 z-10 h-8 w-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center text-ink-muted hover:text-error transition-colors"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <Link href={href} className="block relative aspect-[4/5] bg-plum-50/60">
                <SafeImage
                  src={item.thumbnail}
                  alt={item.productName}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </Link>
              <div className="p-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={href}
                    className="font-serif text-[17px] text-ink hover:text-plum transition-colors line-clamp-1"
                  >
                    {item.productName}
                  </Link>
                  <div className="text-xs text-ink-muted mt-1 inline-flex items-center gap-1">
                    <Heart className="h-3 w-3" strokeWidth={1.5} />
                    Saved
                  </div>
                </div>
                <PriceTag price={item.price} size="sm" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
