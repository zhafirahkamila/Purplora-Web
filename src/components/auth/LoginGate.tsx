"use client";
import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { toast } from "@/components/ui/toaster";

// Wraps a click handler so anonymous users are redirected to /login.
// If authed, calls the wrapped handler.
export function useLoginGate() {
  const router = useRouter();
  const pathname = usePathname();
  const token = useAuthStore((s) => s.token);
  const hydrated = useAuthStore((s) => s.hydrated);

  return React.useCallback(
    (action: () => void | Promise<void>, message = "Sign in to continue.") => {
      if (!hydrated) return;
      if (!token) {
        toast({ title: message, variant: "default" });
        const next = encodeURIComponent(pathname || "/");
        router.push(`/login?next=${next}`);
        return;
      }
      void action();
    },
    [hydrated, token, router, pathname]
  );
}
