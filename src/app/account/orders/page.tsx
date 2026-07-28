"use client";
import * as React from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { useAsync } from "@/lib/hooks/useAsync";
import * as ordersApi from "@/lib/api/orders";
import { formatIDR, formatDate } from "@/lib/format";
import { orderStatusLabel, paymentStatusLabel } from "@/lib/types";
import type { OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

const STATUS_VARIANT: Record<OrderStatus, React.ComponentProps<typeof Badge>["variant"]> = {
  waiting_payment: "warning",
  paid: "soft",
  packing: "soft",
  shipped: "soft",
  completed: "success",
  cancelled: "outline",
};

export default function OrdersPage() {
  const [page, setPage] = React.useState(1);
  const query = useAsync(() => ordersApi.list({ page, limit: 20 }), [page]);

  if (query.loading && !query.data) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-muted text-sm">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
        Loading your orders…
      </div>
    );
  }

  if (query.error) {
    return (
      <div className="py-16 text-center">
        <p className="text-sm text-error mb-4">{query.error}</p>
        <Button variant="secondary" onClick={query.reload}>
          Try again
        </Button>
      </div>
    );
  }

  const rows = query.data?.rows ?? [];
  const totalPages = query.data?.totalPages ?? 1;

  if (rows.length === 0) {
    return (
      <EmptyState
        variant="orders"
        action={
          <Button asChild>
            <Link href="/shop">Browse the shop</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow mb-3">Your orders</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          A record of every kept piece.
        </h1>
      </header>

      <ul className="space-y-3">
        {rows.map((o) => (
          <li key={o.id}>
            <Link
              href={`/account/orders/${o.id}`}
              className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto_auto] items-center gap-4 md:gap-6 rounded-[14px] border border-line bg-white p-5 hover:border-plum-300 transition-colors"
            >
              <div>
                <div className="font-serif text-lg text-ink">{o.orderNumber}</div>
                <div className="text-xs text-ink-muted mt-1">
                  {formatDate(o.createdAt)}
                </div>
              </div>
              <div className="text-xs text-ink-muted">
                Payment: {paymentStatusLabel(o.paymentStatus)}
              </div>
              <div className="tabular-nums text-ink">{formatIDR(o.total)}</div>
              <Badge variant={STATUS_VARIANT[o.orderStatus] ?? "soft"}>
                {orderStatusLabel(o.orderStatus)}
              </Badge>
              <ArrowRight
                className="h-4 w-4 text-ink-muted justify-self-end"
                strokeWidth={1.5}
              />
            </Link>
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3 text-sm">
          <Button
            variant="secondary"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </Button>
          <span className="text-ink-muted tabular-nums">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
