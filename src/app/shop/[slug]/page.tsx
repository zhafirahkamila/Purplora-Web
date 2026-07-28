import type { Metadata } from "next";
import { notFound } from "next/navigation";
import * as productsApi from "@/lib/api/products";
import { ApiError } from "@/lib/api/client";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductGallery } from "@/components/pdp/ProductGallery";
import { ProductInfo } from "@/components/pdp/ProductInfo";
import { RelatedProducts } from "@/components/pdp/RelatedProducts";
import type { Product } from "@/lib/types";

type Params = { slug: string };

async function loadProduct(slug: string): Promise<Product | null> {
  try {
    return await productsApi.getBySlug(slug);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await loadProduct(slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: p.description,
    openGraph: {
      title: p.name,
      description: p.description,
      images: p.images[0] ? [p.images[0]] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) notFound();

  let related: Product[] = [];
  try {
    related = await productsApi.related(product.id, 4);
  } catch {
    related = [];
  }

  return (
    <>
      <div className="container-boutique py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            product.categorySlug
              ? {
                  label: product.categoryName ?? product.categorySlug,
                  href: `/shop?categorySlug=${product.categorySlug}`,
                }
              : { label: product.categoryName ?? "" },
            { label: product.name },
          ]}
          className="mb-8 md:mb-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <ProductGallery images={product.images} alt={product.name} />
          <ProductInfo product={product} />
        </div>
      </div>
      <RelatedProducts products={related} />
    </>
  );
}
