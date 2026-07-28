import { apiGet, apiUpload } from "./client";
import type {
  PaymentDetailDTO,
  PaymentMethodDTO,
  PaymentProofDTO,
} from "./types";

export function get(orderId: number) {
  return apiGet<PaymentDetailDTO>(`/payments/${orderId}`);
}

export function uploadProof(
  orderId: number,
  file: File,
  method?: PaymentMethodDTO
) {
  const form = new FormData();
  form.append("proof", file);
  if (method) form.append("payment_method", method);
  return apiUpload<PaymentProofDTO>(`/payments/${orderId}/proof`, form);
}
