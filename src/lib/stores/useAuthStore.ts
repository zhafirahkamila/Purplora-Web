"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { configureAuth } from "@/lib/api/client";

export type AuthUser = {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin";
  is_active: boolean;
};

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  hydrated: boolean;
  setSession: (token: string, user: AuthUser) => void;
  setUser: (user: AuthUser) => void;
  logout: () => void;
  markHydrated: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      hydrated: false,
      setSession: (token, user) => set({ token, user }),
      setUser: (user) => set({ user }),
      logout: () => set({ token: null, user: null }),
      markHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "purplora-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ token: s.token, user: s.user }),
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    }
  )
);

configureAuth(
  () => useAuthStore.getState().token,
  () => useAuthStore.getState().logout()
);

export function useIsAuthed(): boolean {
  return !!useAuthStore((s) => s.token);
}
