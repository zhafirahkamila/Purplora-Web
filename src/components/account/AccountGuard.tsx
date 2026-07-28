"use client";
import * as React from "react";
import { Loader2 } from "lucide-react";
import { useRequireAuth } from "@/lib/hooks/useRequireAuth";

export function AccountGuard({ children }: { children: React.ReactNode }) {
  const { hydrated, authed } = useRequireAuth();
  if (!hydrated || !authed) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-muted text-sm">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
        Loading…
      </div>
    );
  }
  return <>{children}</>;
}
