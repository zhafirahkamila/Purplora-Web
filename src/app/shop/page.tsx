import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/shop/ShopClient";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Silk scarves, freebies from the Arirang Concert Edition, acrylic keepsakes, and limited chapters from Purplora Studio.",
};

export default function ShopPage() {
  return (
    <div className="container-boutique py-12 md:py-16">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        className="mb-8"
      />
      <header className="max-w-3xl mb-14 md:mb-16">
        <p className="eyebrow mb-4">The shop</p>
        <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-ink">
          Every piece,
          <br />
          <em className="italic font-light">kept in one place.</em>
        </h1>
        <p className="mt-5 text-base md:text-lg text-ink-muted max-w-xl leading-relaxed">
          Browse the current chapter, our year-round classics, and the archived
          editions still available in small numbers.
        </p>
      </header>

      <Suspense fallback={<ShopFallback />}>
        <ShopClient />
      </Suspense>
    </div>
  );
}

function ShopFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
      <div className="hidden lg:block space-y-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[4/5]" />
        ))}
      </div>
    </div>
  );
}
