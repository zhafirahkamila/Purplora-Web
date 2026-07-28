import type { Product } from "@/lib/types";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/shop/ProductGrid";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="container-boutique">
        <SectionHeader
          eyebrow="You may also keep"
          title={<>Pieces from <em className="font-light italic">the same chapter.</em></>}
        />
        <ProductGrid products={products} columns={4} />
      </div>
    </section>
  );
}
