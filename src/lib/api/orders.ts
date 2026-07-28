import { apiGet, apiPost } from "./client";
import { mapOrder, mapOrderListItem } from "./mappers";
import type { OrderDetailDTO, OrderListItemDTO, Paginated } from "./types";
import type { Order, OrderListItem } from "@/lib/types";

export type OrderPage = {
  rows: OrderListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export async function list(params: { page?: number; limit?: number } = {}): Promise<OrderPage> {
  const res = await apiGet<Paginated<OrderListItemDTO>>("/orders", {
    query: params,
  });
  return {
    rows: res.rows.map(mapOrderListItem),
    total: res.total,
    page: res.page,
    limit: res.limit,
    totalPages: res.totalPages,
  };
}

export async function get(id: number): Promise<Order> {
  return mapOrder(await apiGet<OrderDetailDTO>(`/orders/${id}`));
}

export async function cancel(id: number) {
  return apiPost<{ order_number: string; order_status: "cancelled" }>(
    `/orders/${id}/cancel`
  );
}
