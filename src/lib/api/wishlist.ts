import { apiDelete, apiGet, apiPost } from "./client";
import { mapWishlistItem } from "./mappers";
import type { WishlistItemDTO } from "./types";
import type { WishlistItem } from "@/lib/types";

export async function list(): Promise<WishlistItem[]> {
  const res = await apiGet<WishlistItemDTO[]>("/wishlist");
  return (res ?? []).map(mapWishlistItem);
}

export async function add(product_id: number): Promise<WishlistItem> {
  return mapWishlistItem(
    await apiPost<WishlistItemDTO>("/wishlist", { product_id })
  );
}

export async function remove(product_id: number): Promise<null> {
  return apiDelete<null>(`/wishlist/${product_id}`);
}
