"use client";
import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useOrdersStore } from "@/lib/stores/useOrdersStore";
import { formatIDR, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

const STATUS_LABEL: Record<string, string> = {
  awaiting_verification: "Awaiting",
  verified: "Preparing",
  shipped: "Shipped",
  delivered: "Delivered",
};

const STATUS_VARIANT: Record<
  string,
  React.ComponentProps<typeof Badge>["variant"]
> = {
  awaiting_verification: "warning",
  verified: "soft",
  shipped: "soft",
  delivered: "success",
};

export default function OrdersPage() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const orders = useOrdersStore((s) => s.orders);

  if (!mounted) return null;

  if (orders.length === 0) {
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
        {orders.map((o) => (
          <li key={o.id}>
            <Link
              href={`/account/orders/${o.id}`}
              className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto_auto] items-center gap-4 md:gap-6 rounded-[14px] border border-line bg-white p-5 hover:border-plum-300 transition-colors"
            >
              <div>
                <div className="font-serif text-lg text-ink">{o.id}</div>
                <div className="text-xs text-ink-muted mt-1">
                  {formatDate(o.createdAt)} · {o.items.length}{" "}
                  {o.items.length === 1 ? "piece" : "pieces"}
                </div>
              </div>
              <div className="text-xs text-ink-muted">
                {o.shipping.courier} · {o.shipping.service}
              </div>
              <div className="tabular-nums text-ink">
                {formatIDR(o.total)}
              </div>
              <Badge variant={STATUS_VARIANT[o.status] ?? "soft"}>
                {STATUS_LABEL[o.status] ?? o.status}
              </Badge>
              <ArrowRight
                className="h-4 w-4 text-ink-muted justify-self-end"
                strokeWidth={1.5}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
