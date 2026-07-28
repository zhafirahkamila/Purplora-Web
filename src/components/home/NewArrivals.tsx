import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Button } from "@/components/ui/button";
import { getNewArrivals } from "@/lib/data/products";

export function NewArrivals() {
  const items = getNewArrivals(8);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container-boutique">
        <SectionHeader
          eyebrow="Just In"
          title={<>New arrivals for the <em className="font-light italic">quiet season.</em></>}
          intro="A short selection from the atelier — pieces newly finished and released this week."
          action={
            <Button variant="ghost" asChild>
              <Link href="/shop?filter=new">
                View all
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
