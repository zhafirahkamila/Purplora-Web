"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Order } from "@/lib/types";

type OrdersState = {
  orders: Order[];
  add: (order: Order) => void;
  getById: (id: string) => Order | undefined;
};

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      add: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      getById: (id) => get().orders.find((o) => o.id === id),
    }),
    {
      name: "purplora-orders",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
