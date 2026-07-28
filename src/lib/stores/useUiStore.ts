"use client";
import { create } from "zustand";

type UiState = {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setCart: (open: boolean) => void;
  openSearch: () => void;
  setSearch: (open: boolean) => void;
  setMobileNav: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  mobileNavOpen: false,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  setCart: (cartOpen) => set({ cartOpen }),
  openSearch: () => set({ searchOpen: true }),
  setSearch: (searchOpen) => set({ searchOpen }),
  setMobileNav: (mobileNavOpen) => set({ mobileNavOpen }),
}));
