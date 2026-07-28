"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Pencil } from "lucide-react";
import { Stepper } from "@/components/checkout/Stepper";
import { Button } from "@/components/ui/button";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { useOrdersStore } from "@/lib/stores/useOrdersStore";
import { generateOrderId } from "@/lib/format";
import { BCA_ACCOUNT, QRIS } from "@/lib/data/payment";
import { toast } from "@/components/ui/toaster";
import { formatIDR } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function ReviewPage() {
  const router = useRouter();
  const address = useCheckoutStore((s) => s.address);
  const shipping = useCheckoutStore((s) => s.shipping);
  const payment = useCheckoutStore((s) => s.payment);
  const proofFileName = useCheckoutStore((s) => s.proofFileName);
  const reset = useCheckoutStore((s) => s.reset);
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const subtotal = useCartSubtotal();
  const addOrder = useOrdersStore((s) => s.add);

  const [placing, setPlacing] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (mounted) {
      if (!address) router.replace("/checkout/address");
      else if (!shipping) router.replace("/checkout/shipping");
      else if (!proofFileName) router.replace("/checkout/payment");
    }
  }, [mounted, address, shipping, proofFileName, router]);

  if (!mounted || !address || !shipping || !proofFileName) return null;

  const total = subtotal + shipping.cost;
  const method = payment ?? "qris";

  const placeOrder = () => {
    setPlacing(true);
    const order: Order = {
      id: generateOrderId(),
      items,
      address,
      shipping,
      payment: method,
      proofFileName,
      status: "awaiting_verification",
      subtotal,
      total,
      createdAt: new Date().toISOString(),
    };
    addOrder(order);
    clearCart();
    reset();
    toast({
      title: "Order received",
      description: `Your order ${order.id} is awaiting verification.`,
      variant: "success",
    });
    setTimeout(() => router.push(`/checkout/success?id=${order.id}`), 400);
  };

  return (
    <div>
      <Stepper current={4} />
      <header className="mb-10">
        <p className="eyebrow mb-3">Step 05</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Everything look right?
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Have a final read. Once placed, your order enters our verification
          queue.
        </p>
      </header>

      <div className="space-y-6">
        <ReviewCard
          title="Delivery"
          editHref="/checkout/address"
          body={
            <div className="text-sm text-ink leading-relaxed">
              <div className="font-medium">{address.fullName}</div>
              <div className="text-ink-muted">{address.line1}</div>
              {address.line2 && <div className="text-ink-muted">{address.line2}</div>}
              <div className="text-ink-muted">
                {address.city}, {address.province} {address.postalCode}
              </div>
              <div className="text-ink-muted mt-1">
                {address.phone} · {address.email}
              </div>
              {address.notes && (
                <div className="text-xs italic text-ink-muted mt-3">
                  Notes: {address.notes}
                </div>
              )}
            </div>
          }
        />
        <ReviewCard
          title="Shipping"
          editHref="/checkout/shipping"
          body={
            <div className="flex items-center justify-between text-sm">
              <div>
                <div className="text-ink font-medium">
                  {shipping.courier} · {shipping.service}
                </div>
                <div className="text-ink-muted mt-0.5">
                  Estimated {shipping.etd}
                </div>
              </div>
              <div className="tabular-nums text-ink">
                {formatIDR(shipping.cost)}
              </div>
            </div>
          }
        />
        <ReviewCard
          title="Payment"
          editHref="/checkout/payment"
          body={
            <div className="text-sm">
              {method === "qris" ? (
                <>
                  <div className="text-ink font-medium">QRIS</div>
                  <div className="text-ink-muted mt-0.5">
                    {QRIS.merchantName}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-ink font-medium">BCA Transfer</div>
                  <div className="text-ink-muted mt-0.5">
                    {BCA_ACCOUNT.accountNumber} · {BCA_ACCOUNT.accountName}
                  </div>
                </>
              )}
              <div className="mt-3 flex items-center gap-2 text-xs text-success">
                <Check className="h-3 w-3" strokeWidth={2} />
                Proof attached: {proofFileName}
              </div>
            </div>
          }
        />
      </div>

      <div className="mt-10 rounded-[18px] bg-plum-50/60 border border-plum-100 p-6">
        <p className="text-sm text-plum-800 leading-relaxed">
          By placing this order, you agree that payment verification will begin
          once we receive your proof. Orders are typically verified within 1 ×
          24 hours; you'll receive an email when we've confirmed.
        </p>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <Link
          href="/checkout/payment"
          className="text-sm text-plum hover:text-plum-700 uppercase tracking-[0.16em]"
        >
          ← Back to payment
        </Link>
        <Button
          size="lg"
          onClick={placeOrder}
          disabled={placing}
          className="min-w-[220px]"
        >
          {placing ? "Placing…" : `Place order · ${formatIDR(total)}`}
        </Button>
      </div>
    </div>
  );
}

function ReviewCard({
  title,
  body,
  editHref,
}: {
  title: string;
  body: React.ReactNode;
  editHref: string;
}) {
  return (
    <div className="rounded-[18px] border border-line bg-white p-6 md:p-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="eyebrow">{title}</h3>
        <Link
          href={editHref}
          className="text-xs uppercase tracking-[0.16em] text-plum hover:text-plum-700 inline-flex items-center gap-1"
        >
          <Pencil className="h-3 w-3" strokeWidth={1.5} />
          Edit
        </Link>
      </div>
      {body}
    </div>
  );
}
