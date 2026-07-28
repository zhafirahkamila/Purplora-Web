"use client";
import { create } from "zustand";
import type { PaymentMethod } from "@/lib/types";

// Ephemeral checkout state — never persisted. Cleared after order placement
// or explicit reset. Addresses are server-owned (addressesApi); the store
// only tracks which saved-address id the user picked for this checkout.

type CheckoutState = {
  addressId: number | null;
  payment: PaymentMethod | null;
  note: string;
  setAddressId: (id: number | null) => void;
  setPayment: (payment: PaymentMethod | null) => void;
  setNote: (note: string) => void;
  reset: () => void;
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  addressId: null,
  payment: null,
  note: "",
  setAddressId: (addressId) => set({ addressId }),
  setPayment: (payment) => set({ payment }),
  setNote: (note) => set({ note }),
  reset: () => set({ addressId: null, payment: null, note: "" }),
}));
