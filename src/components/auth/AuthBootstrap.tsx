"use client";
import * as React from "react";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import * as auth from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";

export function AuthBootstrap() {
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);
  const setUser = useAuthStore((s) => s.setUser);
  const logout = useAuthStore((s) => s.logout);
  const refreshCart = useCartStore((s) => s.refresh);
  const refreshWishlist = useWishlistStore((s) => s.refresh);
  const resetCart = useCartStore((s) => s.reset);
  const resetWishlist = useWishlistStore((s) => s.reset);
  const ran = React.useRef(false);

  React.useEffect(() => {
    if (!hydrated) return;
    if (!token) {
      resetCart();
      resetWishlist();
      return;
    }
    if (ran.current) return;
    ran.current = true;
    (async () => {
      try {
        const user = await auth.me();
        setUser(user);
        await Promise.all([refreshCart(), refreshWishlist()]);
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
          logout();
        }
      }
    })();
  }, [hydrated, token, setUser, logout, refreshCart, refreshWishlist, resetCart, resetWishlist]);

  return null;
}
