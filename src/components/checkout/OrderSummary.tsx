"use client";
import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { formatIDR } from "@/lib/format";
import { SHIPPING_FEE } from "@/lib/shipping";
import { PriceTag } from "@/components/common/PriceTag";
import { SafeImage } from "@/components/common/SafeImage";
import { PreOrderNote } from "@/components/common/PreOrderNote";
import { cn } from "@/lib/cn";

export function OrderSummary({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = React.useState(!compact);
  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotal();
  const total = subtotal + SHIPPING_FEE;

  return (
    <aside
      className={cn(
        "rounded-[18px] bg-white border border-line",
        className
      )}
    >
      {compact && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between p-5 lg:hidden"
        >
          <span className="text-sm text-ink">
            {open ? "Hide" : "Show"} order summary
          </span>
          <span className="flex items-center gap-3">
            <PriceTag price={total} size="md" />
            <ChevronDown
              className={cn(
                "h-4 w-4 text-ink-muted transition-transform",
                open && "rotate-180"
              )}
              strokeWidth={1.5}
            />
          </span>
        </button>
      )}

      <div className={cn("p-6 md:p-8", compact && !open && "hidden lg:block")}>
        <h3 className="font-serif text-xl text-ink mb-6">Your order</h3>

        <ul className="space-y-4 mb-6 max-h-[320px] overflow-y-auto no-scrollbar">
          {items.map((item) => (
            <li key={item.id} className="flex gap-3">
              <div className="relative h-16 w-14 rounded-[10px] overflow-hidden bg-plum-50 shrink-0">
                <SafeImage
                  src={item.thumbnail}
                  alt={item.productName}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
                <span className="absolute top-1 right-1 h-5 min-w-[20px] px-1 rounded-full bg-plum text-white text-[10px] flex items-center justify-center">
                  {item.quantity}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-ink line-clamp-2 leading-snug">
                  {item.productName}
                </div>
                {item.options.length > 0 && (
                  <div className="text-xs text-ink-muted mt-0.5">
                    {item.options.map((o) => `${o.name}: ${o.value}`).join(" · ")}
                  </div>
                )}
              </div>
              <PriceTag price={item.price * item.quantity} size="sm" />
            </li>
          ))}
        </ul>

        <div className="space-y-3 text-sm">
          <Row label="Subtotal" value={formatIDR(subtotal)} />
          <Row
            label="Shipping"
            value={formatIDR(SHIPPING_FEE)}
            helper="Flat rate"
          />
          <div className="h-px bg-line my-3" />
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Total</span>
            <span className="font-serif text-2xl tabular-nums text-ink">
              {formatIDR(total)}
            </span>
          </div>
        </div>

        <PreOrderNote className="mt-6" />

        <Link
          href="/cart"
          className="mt-4 block text-center text-xs text-plum hover:text-plum-700 uppercase tracking-[0.16em]"
        >
          Edit bag
        </Link>
      </div>
    </aside>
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
