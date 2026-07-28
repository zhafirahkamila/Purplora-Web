"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Stepper } from "@/components/checkout/Stepper";
import { ShippingSelector } from "@/components/checkout/ShippingSelector";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";

export default function ShippingPage() {
  const router = useRouter();
  const address = useCheckoutStore((s) => s.address);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (mounted && !address) router.replace("/checkout/address");
  }, [mounted, address, router]);

  if (!mounted || !address) return null;

  return (
    <div>
      <Stepper current={2} />
      <header className="mb-10">
        <p className="eyebrow mb-3">Step 03</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          How would you like it delivered?
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Shipping to{" "}
          <span className="text-ink">
            {address.city}, {address.province}
          </span>
          . Rates are shown per order.
        </p>
      </header>

      <ShippingSelector />
    </div>
  );
}
