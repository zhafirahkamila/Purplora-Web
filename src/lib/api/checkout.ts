import { apiPost } from "./client";
import type { CheckoutResultDTO, PaymentMethodDTO } from "./types";

export function placeOrder(input: {
  address_id: number;
  payment_method: PaymentMethodDTO;
  note?: string;
}) {
  return apiPost<CheckoutResultDTO>("/checkout", input);
}
