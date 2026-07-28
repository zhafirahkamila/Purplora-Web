import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Button } from "@/components/ui/button";
import * as productsApi from "@/lib/api/products";
import type { Product } from "@/lib/types";

export async function BestSellers() {
  let items: Product[] = [];
  try {
    items = await productsApi.bestSellers(4);
  } catch {
    return null;
  }

  if (items.length === 0) return null;

  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="container-boutique">
        <SectionHeader
          eyebrow="Kept & Carried"
          title={<>Pieces our readers <em className="font-light italic">return to.</em></>}
          intro="The small classics — often reordered, quietly remade in each season."
          action={
            <Button variant="ghost" asChild>
              <Link href="/shop?sort=best-sellers">
                All bestsellers
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </Button>
          }
        />
        <ProductGrid products={items} columns={4} />
      </div>
    </section>
  );
}
