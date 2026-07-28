import { apiDelete, apiGet, apiPost, apiPut } from "./client";
import { mapCart } from "./mappers";
import type { CartDTO } from "./types";
import type { CartLine } from "@/lib/types";

export type CartSnapshot = { items: CartLine[]; total: number };

export async function get(): Promise<CartSnapshot> {
  return mapCart(await apiGet<CartDTO>("/cart"));
}

export async function add(
  product_id: number,
  quantity: number,
  options?: { option_name: string; option_value: string }[]
): Promise<CartSnapshot> {
  return mapCart(
    await apiPost<CartDTO>("/cart", { product_id, quantity, options })
  );
}

export async function updateQuantity(id: number, quantity: number): Promise<CartSnapshot> {
  return mapCart(await apiPut<CartDTO>(`/cart/${id}/quantity`, { quantity }));
}

export async function updateOptions(
  id: number,
  options: { option_name: string; option_value: string }[]
): Promise<CartSnapshot> {
  return mapCart(await apiPut<CartDTO>(`/cart/${id}/options`, { options }));
}

export async function remove(id: number): Promise<CartSnapshot> {
  return mapCart(await apiDelete<CartDTO>(`/cart/${id}`));
}

export async function clear(): Promise<CartSnapshot> {
  return mapCart(await apiDelete<CartDTO>("/cart"));
}
