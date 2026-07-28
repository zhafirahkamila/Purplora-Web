import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Button } from "@/components/ui/button";
import { getBestSellers } from "@/lib/data/products";

export function BestSellers() {
  const items = getBestSellers(4);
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
