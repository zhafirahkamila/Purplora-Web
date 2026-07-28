import { apiGet } from "./client";
import type {
  BestSellerDTO,
  Paginated,
  ProductDTO,
} from "./types";
import { mapProduct } from "./mappers";
import type { Product } from "@/lib/types";

export type ListParams = {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  collection?: string;
  sortBy?: string;
  sortDir?: "asc" | "desc";
};

export type ProductPage = {
  rows: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

function mapPage(res: Paginated<ProductDTO>): ProductPage {
  return {
    rows: res.rows.map(mapProduct),
    total: res.total,
    page: res.page,
    limit: res.limit,
    totalPages: res.totalPages,
  };
}

export async function list(params: ListParams = {}): Promise<ProductPage> {
  const res = await apiGet<Paginated<ProductDTO>>("/products", { query: params });
  return mapPage(res);
}

export async function getById(id: number): Promise<Product> {
  return mapProduct(await apiGet<ProductDTO>(`/products/${id}`));
}

export async function getBySlug(slug: string): Promise<Product> {
  return mapProduct(await apiGet<ProductDTO>(`/products/slug/${slug}`));
}

export async function newArrivals(limit = 8): Promise<Product[]> {
  const res = await apiGet<Paginated<ProductDTO> | { rows: ProductDTO[] }>(
    "/products/new-arrivals",
    { query: { limit } }
  );
  return (res.rows ?? []).map(mapProduct);
}

export async function bestSellers(limit = 8): Promise<Product[]> {
  const res = await apiGet<{ rows: BestSellerDTO[] }>("/products/best-sellers", {
    query: { limit },
  });
  return (res.rows ?? []).map((b) =>
    mapProduct({
      id: b.id,
      category_id: 0,
      sku: b.sku,
      name: b.name,
      slug: b.slug,
      price: b.price,
      stock: 0,
      thumbnail: b.thumbnail ?? null,
      is_best_seller: true,
    })
  );
}

export async function related(id: number, limit = 8): Promise<Product[]> {
  const res = await apiGet<{ rows: ProductDTO[] }>(`/products/${id}/related`, {
    query: { limit },
  });
  return (res.rows ?? []).map(mapProduct);
}

export async function search(
  q: string,
  params: Omit<ListParams, "search"> = {}
): Promise<ProductPage> {
  const res = await apiGet<Paginated<ProductDTO>>("/products/search", {
    query: { q, ...params },
  });
  return mapPage(res);
}

export async function byCategory(
  slug: string,
  params: Omit<ListParams, "categoryId"> = {}
): Promise<ProductPage> {
  const res = await apiGet<Paginated<ProductDTO>>(`/products/by-category/${slug}`, {
    query: params,
  });
  return mapPage(res);
}
