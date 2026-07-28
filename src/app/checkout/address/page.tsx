"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Plus, Check } from "lucide-react";
import { Stepper } from "@/components/checkout/Stepper";
import { AddressForm } from "@/components/checkout/AddressForm";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { useAsync } from "@/lib/hooks/useAsync";
import { useRequireAuth } from "@/lib/hooks/useRequireAuth";
import * as addressesApi from "@/lib/api/addresses";
import type { Address, AddressInput } from "@/lib/types";
import { toast } from "@/components/ui/toaster";
import { cn } from "@/lib/cn";

export default function AddressPage() {
  const router = useRouter();
  const { hydrated, authed } = useRequireAuth();
  const items = useCartStore((s) => s.items);
  const addressId = useCheckoutStore((s) => s.addressId);
  const setAddressId = useCheckoutStore((s) => s.setAddressId);

  const query = useAsync<Address[]>(
    () => (authed ? addressesApi.list() : Promise.resolve([])),
    [authed]
  );
  const [adding, setAdding] = React.useState(false);
  const [selected, setSelected] = React.useState<number | null>(addressId);

  React.useEffect(() => {
    if (authed && items.length === 0) router.replace("/cart");
  }, [authed, items.length, router]);

  // Preselect default address once loaded — computed during render to avoid
  // "setState in effect body".
  const [seededFor, setSeededFor] = React.useState<Address[] | null>(null);
  if (query.data && seededFor !== query.data && selected == null) {
    setSeededFor(query.data);
    const def = query.data.find((a) => a.isDefault) ?? query.data[0];
    if (def) setSelected(def.id);
  }

  if (!hydrated || !authed) return null;

  const addresses = query.data ?? [];

  const create = async (input: AddressInput) => {
    const res = await addressesApi.create(input);
    setAdding(false);
    setSelected(res.id);
    toast({ title: "Address saved", variant: "success" });
    query.reload();
  };

  const continueToPayment = () => {
    if (!selected) {
      toast({ title: "Choose an address to continue.", variant: "error" });
      return;
    }
    setAddressId(selected);
    router.push("/checkout/payment");
  };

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

      {query.loading && !query.data ? (
        <div className="flex items-center justify-center py-10 text-ink-muted text-sm">
          <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
          Loading addresses…
        </div>
      ) : adding || addresses.length === 0 ? (
        <div>
          {addresses.length > 0 && (
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="mb-6 text-sm text-plum hover:text-plum-700"
            >
              ← Use a saved address
            </button>
          )}
          <AddressForm
            onSubmit={create}
            submitLabel="Save & use this address"
            onCancel={addresses.length > 0 ? () => setAdding(false) : undefined}
          />
        </div>
      ) : (
        <div>
          <ul className="space-y-3">
            {addresses.map((a) => {
              const active = selected === a.id;
              return (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(a.id)}
                    className={cn(
                      "w-full text-left rounded-[14px] border p-5 transition-colors",
                      active
                        ? "border-plum bg-plum-50/40 shadow-[0_8px_24px_rgba(75,53,94,0.08)]"
                        : "border-line bg-white hover:border-plum-300"
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-medium text-ink">
                          {a.fullName}
                          {a.isDefault && (
                            <span className="ml-2 text-xs text-plum uppercase tracking-[0.16em]">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-ink-muted mt-1">
                          {a.line1}
                          {a.line2 ? `, ${a.line2}` : ""}
                        </div>
                        <div className="text-sm text-ink-muted">
                          {a.district ? `${a.district}, ` : ""}
                          {a.city}, {a.province} {a.postalCode}
                        </div>
                        <div className="text-xs text-ink-muted mt-1">
                          {a.phone}
                        </div>
                      </div>
                      {active && (
                        <Check
                          className="h-4 w-4 text-plum mt-1 shrink-0"
                          strokeWidth={2}
                        />
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6">
            <Button variant="secondary" onClick={() => setAdding(true)}>
              <Plus className="h-4 w-4" strokeWidth={1.5} />
              Add a new address
            </Button>
          </div>

          <div className="mt-10 flex justify-end">
            <Button size="lg" onClick={continueToPayment}>
              Continue to payment
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
