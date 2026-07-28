import { apiGet } from "./client";
import type { ShipmentDTO } from "./types";

export function get(orderId: number) {
  return apiGet<ShipmentDTO>(`/shipments/${orderId}`);
}
