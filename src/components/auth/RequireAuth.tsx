"use client";
import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/stores/useAuthStore";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);

  React.useEffect(() => {
    if (hydrated && !token) {
      const next = encodeURIComponent(pathname || "/account");
      router.replace(`/login?next=${next}`);
    }
  }, [hydrated, token, pathname, router]);

  if (!hydrated || !token) {
    return (
      <div className="container-boutique py-24">
        <div className="h-8 w-40 bg-line/60 rounded animate-pulse" />
        <div className="mt-6 h-4 w-64 bg-line/40 rounded animate-pulse" />
      </div>
    );
  }
  return <>{children}</>;
}
