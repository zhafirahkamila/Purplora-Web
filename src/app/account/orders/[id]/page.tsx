"use client";
import * as React from "react";
import Link from "next/link";
import { use } from "react";
import { useOrdersStore } from "@/lib/stores/useOrdersStore";
import { getProductById } from "@/lib/data/products";
import { formatIDR, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/common/SafeImage";

const STATUS_LABEL: Record<string, string> = {
  awaiting_verification: "Awaiting verification",
  verified: "Preparing for dispatch",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const order = useOrdersStore((s) => s.orders.find((o) => o.id === id));

  if (!mounted) return null;

  if (!order) {
    return (
      <EmptyState
        variant="orders"
        title="Order not found"
        description="We couldn't find that order in this browser. Check the order number and try again."
        action={
          <Button asChild>
            <Link href="/account/orders">Back to orders</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div>
      <header className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Order</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
            {order.id}
          </h1>
          <p className="mt-3 text-ink-muted">
            Placed {formatDate(order.createdAt)}
          </p>
        </div>
        <Badge
          variant={order.status === "delivered" ? "success" : "warning"}
        >
          {STATUS_LABEL[order.status]}
        </Badge>
      </header>

      <section className="rounded-[18px] border border-line bg-white p-6 md:p-8">
        <h3 className="eyebrow mb-4">Pieces</h3>
        <ul className="divide-y divide-line">
          {order.items.map((item) => {
            const p = getProductById(item.productId);
            if (!p) return null;
            return (
              <li key={item.productId} className="flex gap-4 py-4">
                <div className="relative h-16 w-14 rounded-[10px] overflow-hidden bg-plum-50 shrink-0">
                  <SafeImage
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/shop/${p.slug}`}
                    className="text-sm text-ink hover:text-plum transition-colors"
                  >
                    {p.name}
                  </Link>
                  <div className="text-xs text-ink-muted mt-1">
                    Qty {item.qty}
                  </div>
                </div>
                <div className="tabular-nums text-sm text-ink">
                  {formatIDR(p.price * item.qty)}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 pt-6 border-t border-line space-y-2 text-sm">
          <Row label="Subtotal" value={formatIDR(order.subtotal)} />
          <Row
            label={`Shipping · ${order.shipping.courier} ${order.shipping.service}`}
            value={formatIDR(order.shipping.cost)}
          />
          <div className="h-px bg-line my-2" />
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Total</span>
            <span className="font-serif text-xl tabular-nums text-ink">
              {formatIDR(order.total)}
            </span>
          </div>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-[18px] border border-line bg-white p-6 md:p-8">
          <h3 className="eyebrow mb-4">Delivery to</h3>
          <div className="text-sm text-ink leading-relaxed">
            <div className="font-medium">{order.address.fullName}</div>
            <div className="text-ink-muted">{order.address.line1}</div>
            <div className="text-ink-muted">
              {order.address.city}, {order.address.province}{" "}
              {order.address.postalCode}
            </div>
          </div>
        </section>
        <section className="rounded-[18px] border border-line bg-white p-6 md:p-8">
          <h3 className="eyebrow mb-4">Payment</h3>
          <div className="text-sm text-ink">
            {order.payment === "qris" ? "QRIS" : "BCA Transfer"}
          </div>
          {order.proofFileName && (
            <div className="text-xs text-ink-muted mt-2">
              Proof: {order.proofFileName}
            </div>
          )}
        </section>
      </div>

      <div className="mt-10">
        <Link
          href="/account/orders"
          className="text-sm text-plum hover:text-plum-700"
        >
          ← Back to orders
        </Link>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between text-sm">
      <span className="text-ink-muted">{label}</span>
      <span className="text-ink tabular-nums">{value}</span>
    </div>
  );
}
