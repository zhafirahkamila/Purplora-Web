"use client";
import { create } from "zustand";
import type { WishlistItem } from "@/lib/types";
import * as wishlistApi from "@/lib/api/wishlist";
import { ApiError } from "@/lib/api/client";

type WishlistState = {
  items: WishlistItem[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  add: (productId: number) => Promise<void>;
  remove: (productId: number) => Promise<void>;
  has: (productId: number) => boolean;
  reset: () => void;
};

export const useWishlistStore = create<WishlistState>()((set, get) => ({
  items: [],
  loading: false,
  error: null,
  refresh: async () => {
    set({ loading: true, error: null });
    try {
      const items = await wishlistApi.list();
      set({ items, loading: false });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : "Failed to load wishlist.";
      set({ loading: false, error: message });
    }
  },
  add: async (productId) => {
    const item = await wishlistApi.add(productId);
    set((s) => ({
      items: [...s.items.filter((i) => i.productId !== productId), item],
    }));
  },
  remove: async (productId) => {
    await wishlistApi.remove(productId);
    set((s) => ({ items: s.items.filter((i) => i.productId !== productId) }));
  },
  has: (productId) => get().items.some((i) => i.productId === productId),
  reset: () => set({ items: [], error: null }),
}));

export function useWishlistCount(): number {
  return useWishlistStore((s) => s.items.length);
}
