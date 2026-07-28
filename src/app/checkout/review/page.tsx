"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Pencil } from "lucide-react";
import { Stepper } from "@/components/checkout/Stepper";
import { Button } from "@/components/ui/button";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { useRequireAuth } from "@/lib/hooks/useRequireAuth";
import { useAsync } from "@/lib/hooks/useAsync";
import * as addressesApi from "@/lib/api/addresses";
import * as checkoutApi from "@/lib/api/checkout";
import { BCA_ACCOUNT, QRIS } from "@/lib/data/payment";
import { toast } from "@/components/ui/toaster";
import { formatIDR } from "@/lib/format";
import { SHIPPING_FEE } from "@/lib/shipping";
import { ApiError } from "@/lib/api/client";

export default function ReviewPage() {
  const router = useRouter();
  const { hydrated, authed } = useRequireAuth();

  const addressId = useCheckoutStore((s) => s.addressId);
  const payment = useCheckoutStore((s) => s.payment);
  const note = useCheckoutStore((s) => s.note);
  const resetCheckout = useCheckoutStore((s) => s.reset);
  const items = useCartStore((s) => s.items);
  const refreshCart = useCartStore((s) => s.refresh);
  const subtotal = useCartSubtotal();

  const addressQuery = useAsync(
    () => (addressId ? addressesApi.get(addressId) : Promise.resolve(null)),
    [addressId]
  );

  const [placing, setPlacing] = React.useState(false);
  React.useEffect(() => {
    if (!authed) return;
    if (!addressId) router.replace("/checkout/address");
    else if (!payment) router.replace("/checkout/payment");
  }, [authed, addressId, payment, router]);

  if (!hydrated || !authed || !addressId || !payment) return null;

  const address = addressQuery.data;
  const total = subtotal + SHIPPING_FEE;

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const res = await checkoutApi.placeOrder({
        address_id: addressId,
        payment_method: payment,
        note: note || undefined,
      });
      await refreshCart();
      resetCheckout();
      toast({
        title: "Order received",
        description: `Order ${res.order_number} is awaiting your payment proof.`,
        variant: "success",
      });
      router.push(`/checkout/success?id=${res.order_id}`);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't place order.";
      toast({ title: message, variant: "error" });
      setPlacing(false);
    }
  };

  return (
    <div>
      <Stepper current={3} />
      <header className="mb-10">
        <p className="eyebrow mb-3">Step 04</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Everything look right?
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Have a final read. Once placed, you&apos;ll be able to upload proof of
          payment on the next screen.
        </p>
      </header>

      <div className="space-y-6">
        <ReviewCard
          title="Delivery"
          editHref="/checkout/address"
          body={
            addressQuery.loading ? (
              <div className="text-sm text-ink-muted inline-flex items-center gap-2">
                <Loader2 className="h-3 w-3 animate-spin" strokeWidth={1.5} />
                Loading…
              </div>
            ) : address ? (
              <div className="text-sm text-ink leading-relaxed">
                <div className="font-medium">{address.fullName}</div>
                <div className="text-ink-muted">{address.line1}</div>
                {address.line2 && (
                  <div className="text-ink-muted">{address.line2}</div>
                )}
                <div className="text-ink-muted">
                  {address.district ? `${address.district}, ` : ""}
                  {address.city}, {address.province} {address.postalCode}
                </div>
                <div className="text-ink-muted mt-1">
                  {address.phone}
                  {address.email ? ` · ${address.email}` : ""}
                </div>
              </div>
            ) : (
              <div className="text-sm text-error">Address not found.</div>
            )
          }
        />

        <ReviewCard
          title="Items"
          editHref="/cart"
          body={
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex items-start justify-between py-3 gap-4 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <div className="text-sm text-ink line-clamp-1">
                      {item.productName}
                    </div>
                    <div className="text-xs text-ink-muted mt-0.5">
                      Qty {item.quantity} · {formatIDR(item.price)}
                    </div>
                  </div>
                  <div className="tabular-nums text-sm text-ink shrink-0">
                    {formatIDR(item.price * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>
          }
        />

        <ReviewCard
          title="Payment"
          editHref="/checkout/payment"
          body={
            <div className="text-sm">
              {payment === "qris" ? (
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
              {note && (
                <div className="mt-3 text-xs italic text-ink-muted">
                  Note: {note}
                </div>
              )}
            </div>
          }
        />

        <div className="rounded-[18px] border border-line bg-white p-6 md:p-8 space-y-2 text-sm">
          <Row label="Subtotal" value={formatIDR(subtotal)} />
          <Row label="Shipping" value={formatIDR(SHIPPING_FEE)} helper="Flat rate" />
          <div className="h-px bg-line my-2" />
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Total</span>
            <span className="font-serif text-2xl tabular-nums text-ink">
              {formatIDR(total)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-[18px] bg-plum-50/60 border border-plum-100 p-6">
        <p className="text-sm text-plum-800 leading-relaxed">
          By placing this order, you agree that payment verification will begin
          once we receive your proof. Orders are typically verified within 1 ×
          24 hours; you&apos;ll receive an email when we&apos;ve confirmed.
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
          disabled={placing || items.length === 0}
          className="min-w-[220px]"
        >
          {placing ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
              Placing…
            </>
          ) : (
            `Place order · ${formatIDR(total)}`
          )}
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

function Row({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <div>
        <div className="text-ink-muted">{label}</div>
        {helper && <div className="text-xs text-ink-muted mt-0.5">{helper}</div>}
      </div>
      <span className="text-ink tabular-nums">{value}</span>
    </div>
  );
}
