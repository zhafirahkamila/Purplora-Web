import type { ShippingOption } from "@/lib/types";

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "jne-reg",
    courier: "JNE",
    service: "REG",
    etd: "2–3 days",
    cost: 22000,
  },
  {
    id: "jne-yes",
    courier: "JNE",
    service: "YES · Next Day",
    etd: "1 day",
    cost: 38000,
  },
  {
    id: "jnt-ez",
    courier: "J&T",
    service: "EZ",
    etd: "2–4 days",
    cost: 19000,
  },
  {
    id: "jnt-eco",
    courier: "J&T",
    service: "ECO",
    etd: "3–5 days",
    cost: 15000,
  },
];

export function getShippingOption(id: string): ShippingOption | undefined {
  return SHIPPING_OPTIONS.find((o) => o.id === id);
}
