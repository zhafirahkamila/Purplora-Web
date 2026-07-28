"use client";
import * as React from "react";
import Link from "next/link";
import { use } from "react";
import { Loader2 } from "lucide-react";
import { useAsync } from "@/lib/hooks/useAsync";
import * as ordersApi from "@/lib/api/orders";
import { formatIDR, formatDate } from "@/lib/format";
import { orderStatusLabel, paymentStatusLabel } from "@/lib/types";
import type { OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/common/SafeImage";
import { toast } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api/client";
import { ProofUpload } from "@/components/checkout/ProofUpload";

const STATUS_VARIANT: Record<OrderStatus, React.ComponentProps<typeof Badge>["variant"]> = {
  waiting_payment: "warning",
  paid: "soft",
  packing: "soft",
  shipped: "soft",
  completed: "success",
  cancelled: "outline",
};

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const orderId = Number(id);
  const query = useAsync(() => ordersApi.get(orderId), [orderId]);
  const [cancelling, setCancelling] = React.useState(false);

  const order = query.data;

  const doCancel = async () => {
    if (!order) return;
    if (typeof window !== "undefined" && !window.confirm("Cancel this order?"))
      return;
    setCancelling(true);
    try {
      await ordersApi.cancel(order.id);
      toast({ title: "Order cancelled", variant: "success" });
      query.reload();
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't cancel order.";
      toast({ title: message, variant: "error" });
    } finally {
      setCancelling(false);
    }
  };

  if (query.loading && !order) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-muted text-sm">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
        Loading order…
      </div>
    );
  }

  if (query.error || !order) {
    return (
      <EmptyState
        variant="orders"
        title="Order not found"
        description={query.error ?? "We couldn't find that order."}
        action={
          <Button asChild>
            <Link href="/account/orders">Back to orders</Link>
          </Button>
        }
      />
    );
  }

  const canCancel = order.orderStatus === "waiting_payment";
  const needsProof = order.paymentStatus === "waiting_payment";

  return (
    <div>
      <header className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Order</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
            {order.orderNumber}
          </h1>
          <p className="mt-3 text-ink-muted">
            Placed {formatDate(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-2">
          <Badge variant={STATUS_VARIANT[order.orderStatus] ?? "soft"}>
            {orderStatusLabel(order.orderStatus)}
          </Badge>
          <span className="text-xs text-ink-muted">
            Payment: {paymentStatusLabel(order.paymentStatus)}
          </span>
        </div>
      </header>

      <section className="rounded-[18px] border border-line bg-white p-6 md:p-8">
        <h3 className="eyebrow mb-4">Pieces</h3>
        <ul className="divide-y divide-line">
          {order.items.map((item) => {
            const href = item.slug ? `/shop/${item.slug}` : "/shop";
            return (
              <li key={`${item.productId}-${item.productName}`} className="flex gap-4 py-4">
                <div className="relative h-16 w-14 rounded-[10px] overflow-hidden bg-plum-50 shrink-0">
                  <SafeImage
                    src={item.thumbnail}
                    alt={item.productName}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={href}
                    className="text-sm text-ink hover:text-plum transition-colors"
                  >
                    {item.productName}
                  </Link>
                  <div className="text-xs text-ink-muted mt-1">
                    Qty {item.quantity} · {formatIDR(item.price)} each
                  </div>
                  {item.options.length > 0 && (
                    <div className="text-xs text-ink-muted mt-0.5">
                      {item.options
                        .map((o) => `${o.name}: ${o.value}`)
                        .join(" · ")}
                    </div>
                  )}
                </div>
                <div className="tabular-nums text-sm text-ink">
                  {formatIDR(item.subtotal)}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 pt-6 border-t border-line space-y-2 text-sm">
          <Row label="Subtotal" value={formatIDR(order.subtotal)} />
          <Row label="Shipping" value={formatIDR(order.shippingCost)} />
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
            {order.address.line2 && (
              <div className="text-ink-muted">{order.address.line2}</div>
            )}
            <div className="text-ink-muted">
              {order.address.district ? `${order.address.district}, ` : ""}
              {order.address.city}, {order.address.province}{" "}
              {order.address.postalCode}
            </div>
            <div className="text-ink-muted mt-1">{order.address.phone}</div>
          </div>
        </section>
        <section className="rounded-[18px] border border-line bg-white p-6 md:p-8">
          <h3 className="eyebrow mb-4">Payment & shipment</h3>
          <div className="text-sm text-ink">
            {order.paymentMethod === "qris" ? "QRIS" : "BCA Transfer"}
          </div>
          <div className="text-xs text-ink-muted mt-1">
            {paymentStatusLabel(order.paymentStatus)}
          </div>
          {order.shipment && (
            <div className="mt-4 pt-4 border-t border-line text-sm">
              <div className="text-ink capitalize">
                {order.shipment.courier}
                {order.shipment.service ? ` · ${order.shipment.service}` : ""}
              </div>
              {order.shipment.trackingNumber && (
                <div className="text-xs text-ink-muted mt-1">
                  Tracking: {order.shipment.trackingNumber}
                </div>
              )}
              {order.shipment.shippedAt && (
                <div className="text-xs text-ink-muted mt-1">
                  Shipped {formatDate(order.shipment.shippedAt)}
                </div>
              )}
            </div>
          )}
          {order.note && (
            <div className="mt-4 pt-4 border-t border-line text-xs italic text-ink-muted">
              Note: {order.note}
            </div>
          )}
        </section>
      </div>

      {needsProof && order.orderStatus !== "cancelled" && (
        <section className="mt-6 rounded-[18px] border border-line bg-white p-6 md:p-8">
          <h3 className="eyebrow mb-2">Upload proof of payment</h3>
          <p className="text-sm text-ink-muted mb-4">
            Send a screenshot of your bank/wallet confirmation — we verify
            within 1 × 24 hours.
          </p>
          <ProofUpload
            orderId={order.id}
            paymentMethod={order.paymentMethod}
            onUploaded={() => query.reload()}
          />
        </section>
      )}

      <div className="mt-10 flex items-center justify-between">
        <Link
          href="/account/orders"
          className="text-sm text-plum hover:text-plum-700"
        >
          ← Back to orders
        </Link>
        {canCancel && (
          <Button variant="secondary" onClick={doCancel} disabled={cancelling}>
            {cancelling ? "Cancelling…" : "Cancel order"}
          </Button>
        )}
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
