"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/lib/types";
import { getProductById } from "@/lib/data/products";

type CartState = {
  items: CartItem[];
  add: (productId: string, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (productId, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === productId ? { ...i, qty: i.qty + qty } : i
              ),
            };
          }
          return { items: [...state.items, { productId, qty }] };
        }),
      updateQty: (productId, qty) =>
        set((state) => ({
          items:
            qty <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId ? { ...i, qty } : i
                ),
        })),
      remove: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "purplora-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export function useCartSubtotal() {
  const items = useCartStore((s) => s.items);
  return items.reduce((sum, item) => {
    const p = getProductById(item.productId);
    return sum + (p?.price ?? 0) * item.qty;
  }, 0);
}

export function useCartCount() {
  const items = useCartStore((s) => s.items);
  return items.reduce((sum, item) => sum + item.qty, 0);
}
