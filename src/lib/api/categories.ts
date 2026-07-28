import { apiGet } from "./client";
import { mapCategory } from "./mappers";
import type { CategoryDTO } from "./types";
import type { Category } from "@/lib/types";

export async function list(): Promise<Category[]> {
  const res = await apiGet<CategoryDTO[]>("/categories");
  return (res ?? []).map(mapCategory);
}

export async function get(id: number): Promise<Category> {
  return mapCategory(await apiGet<CategoryDTO>(`/categories/${id}`));
}
