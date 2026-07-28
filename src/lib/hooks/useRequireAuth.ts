"use client";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/stores/useAuthStore";

// Redirects to /login?next=<pathname> once the auth store has hydrated and no
// token is present. Returns { hydrated, authed } so callers can render a
// placeholder while auth is being restored from localStorage.
export function useRequireAuth() {
  const router = useRouter();
  const pathname = usePathname();
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);

  React.useEffect(() => {
    if (!hydrated) return;
    if (token) return;
    const next = pathname && pathname !== "/" ? `?next=${encodeURIComponent(pathname)}` : "";
    router.replace(`/login${next}`);
  }, [hydrated, token, pathname, router]);

  return { hydrated, authed: Boolean(token) };
}
