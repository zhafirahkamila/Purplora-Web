"use client";
import { create } from "zustand";
import type { CartLine } from "@/lib/types";
import * as cartApi from "@/lib/api/cart";
import { ApiError } from "@/lib/api/client";

type CartState = {
  items: CartLine[];
  total: number;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  add: (
    productId: number,
    quantity?: number,
    options?: { option_name: string; option_value: string }[]
  ) => Promise<void>;
  updateQty: (id: number, quantity: number) => Promise<void>;
  remove: (id: number) => Promise<void>;
  clear: () => Promise<void>;
  reset: () => void;
};

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  total: 0,
  loading: false,
  error: null,
  refresh: async () => {
    set({ loading: true, error: null });
    try {
      const snap = await cartApi.get();
      set({ items: snap.items, total: snap.total, loading: false });
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Failed to load cart.";
      set({ loading: false, error: message });
    }
  },
  add: async (productId, quantity = 1, options) => {
    const snap = await cartApi.add(productId, quantity, options);
    set({ items: snap.items, total: snap.total });
  },
  updateQty: async (id, quantity) => {
    const snap =
      quantity <= 0
        ? await cartApi.remove(id)
        : await cartApi.updateQuantity(id, quantity);
    set({ items: snap.items, total: snap.total });
  },
  remove: async (id) => {
    const snap = await cartApi.remove(id);
    set({ items: snap.items, total: snap.total });
  },
  clear: async () => {
    const snap = await cartApi.clear();
    set({ items: snap.items, total: snap.total });
  },
  reset: () => set({ items: [], total: 0, error: null }),
}));

export function useCartCount(): number {
  const items = useCartStore((s) => s.items);
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function useCartSubtotal(): number {
  return useCartStore((s) => s.total);
}
