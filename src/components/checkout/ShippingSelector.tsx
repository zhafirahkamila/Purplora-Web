"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Truck, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SHIPPING_OPTIONS, getShippingOption } from "@/lib/data/shipping";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { formatIDR } from "@/lib/format";
import { FULFILLMENT } from "@/lib/data/fulfillment";
import { cn } from "@/lib/cn";

export function ShippingSelector() {
  const router = useRouter();
  const shipping = useCheckoutStore((s) => s.shipping);
  const setShipping = useCheckoutStore((s) => s.setShipping);
  const [selected, setSelected] = React.useState(shipping?.id ?? SHIPPING_OPTIONS[0].id);

  const onNext = () => {
    const opt = getShippingOption(selected);
    if (opt) {
      setShipping(opt);
      router.push("/checkout/payment");
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-start gap-3 rounded-[14px] bg-plum-50 text-plum px-4 py-3.5">
        <Package className="h-4 w-4 mt-0.5 shrink-0" strokeWidth={1.5} />
        <p className="text-sm leading-relaxed">
          {FULFILLMENT.checkoutLeadIn}
        </p>
      </div>

      <RadioGroup
        value={selected}
        onValueChange={setSelected}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {SHIPPING_OPTIONS.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <label
              key={opt.id}
              htmlFor={opt.id}
              className={cn(
                "flex flex-col rounded-[18px] border p-6 cursor-pointer transition-all",
                isSelected
                  ? "border-plum bg-plum-50/40 shadow-[0_8px_24px_rgba(75,53,94,0.08)]"
                  : "border-line bg-white hover:border-plum-300"
              )}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-white border border-line flex items-center justify-center text-plum">
                    <Truck className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="font-serif text-lg text-ink leading-tight">
                      {opt.courier}
                    </div>
                    <div className="text-xs text-ink-muted">{opt.service}</div>
                  </div>
                </div>
                <RadioGroupItem value={opt.id} id={opt.id} />
              </div>
              <div className="flex items-baseline justify-between mt-auto">
                <span className="text-xs text-ink-muted uppercase tracking-[0.16em]">
                  {opt.etd}
                </span>
                <span className="font-medium tabular-nums text-ink">
                  {formatIDR(opt.cost)}
                </span>
              </div>
            </label>
          );
        })}
      </RadioGroup>

      <div className="mt-10 flex justify-end">
        <Button size="lg" onClick={onNext}>
          Continue to payment
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  );
}
