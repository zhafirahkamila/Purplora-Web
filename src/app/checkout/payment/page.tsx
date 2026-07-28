"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Stepper } from "@/components/checkout/Stepper";
import { PaymentSelector } from "@/components/checkout/PaymentSelector";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { formatIDR } from "@/lib/format";
import { useCartSubtotal } from "@/lib/stores/useCartStore";

export default function PaymentPage() {
  const router = useRouter();
  const shipping = useCheckoutStore((s) => s.shipping);
  const address = useCheckoutStore((s) => s.address);
  const subtotal = useCartSubtotal();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (mounted) {
      if (!address) router.replace("/checkout/address");
      else if (!shipping) router.replace("/checkout/shipping");
    }
  }, [mounted, address, shipping, router]);

  if (!mounted || !shipping || !address) return null;

  const total = subtotal + shipping.cost;

  return (
    <div>
      <Stepper current={3} />
      <header className="mb-10">
        <p className="eyebrow mb-3">Step 04</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Choose how to pay.
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Your total today is{" "}
          <span className="text-ink font-medium tabular-nums">
            {formatIDR(total)}
          </span>
          . Both methods are verified within 1 × 24 hours.
        </p>
      </header>
      <PaymentSelector />
    </div>
  );
}
