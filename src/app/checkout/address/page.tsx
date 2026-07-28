"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Stepper } from "@/components/checkout/Stepper";
import { AddressForm } from "@/components/checkout/AddressForm";
import { useCartStore } from "@/lib/stores/useCartStore";

export default function AddressPage() {
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const items = useCartStore((s) => s.items);

  React.useEffect(() => {
    if (mounted && items.length === 0) router.replace("/cart");
  }, [mounted, items.length, router]);

  if (!mounted) return null;

  return (
    <div>
      <Stepper current={1} />

      <header className="mb-10">
        <p className="eyebrow mb-3">Step 02</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Where should we send it?
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          Your address stays with your order — nothing more. Read our{" "}
          <Link href="/about#privacy" className="text-plum hover:underline">
            privacy notes
          </Link>
          .
        </p>
      </header>

      <AddressForm />
    </div>
  );
}
