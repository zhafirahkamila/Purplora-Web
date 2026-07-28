"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Stepper } from "@/components/checkout/Stepper";
import { PaymentSelector } from "@/components/checkout/PaymentSelector";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { useRequireAuth } from "@/lib/hooks/useRequireAuth";
import { formatIDR } from "@/lib/format";
import { SHIPPING_FEE } from "@/lib/shipping";
import { useCartSubtotal } from "@/lib/stores/useCartStore";

export default function PaymentPage() {
  const router = useRouter();
  const { hydrated, authed } = useRequireAuth();
  const addressId = useCheckoutStore((s) => s.addressId);
  const subtotal = useCartSubtotal();
  React.useEffect(() => {
    if (authed && !addressId) router.replace("/checkout/address");
  }, [authed, addressId, router]);

  if (!hydrated || !authed || !addressId) return null;

  const total = subtotal + SHIPPING_FEE;

  return (
    <div>
      <Stepper current={2} />
      <header className="mb-10">
        <p className="eyebrow mb-3">Step 03</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Choose how to pay.
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Your total today is{" "}
          <span className="text-ink font-medium tabular-nums">
            {formatIDR(total)}
          </span>
          . Both methods are verified within 1 × 24 hours after we receive your
          proof of payment.
        </p>
      </header>
      <PaymentSelector />
    </div>
  );
}
