"use client";
import { create } from "zustand";
import type { Address, PaymentMethod, ShippingOption } from "@/lib/types";

type CheckoutState = {
  guest: boolean;
  address: Address | null;
  shipping: ShippingOption | null;
  payment: PaymentMethod | null;
  proofFileName: string | null;
  setGuest: (guest: boolean) => void;
  setAddress: (address: Address) => void;
  setShipping: (shipping: ShippingOption) => void;
  setPayment: (payment: PaymentMethod) => void;
  setProof: (fileName: string | null) => void;
  reset: () => void;
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  guest: true,
  address: null,
  shipping: null,
  payment: null,
  proofFileName: null,
  setGuest: (guest) => set({ guest }),
  setAddress: (address) => set({ address }),
  setShipping: (shipping) => set({ shipping }),
  setPayment: (payment) => set({ payment }),
  setProof: (proofFileName) => set({ proofFileName }),
  reset: () =>
    set({
      guest: true,
      address: null,
      shipping: null,
      payment: null,
      proofFileName: null,
    }),
}));
