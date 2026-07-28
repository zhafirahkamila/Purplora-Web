"use client";
import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { getProductById } from "@/lib/data/products";
import { formatIDR } from "@/lib/format";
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
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(!compact);
  React.useEffect(() => setMounted(true), []);

  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotal();
  const shipping = useCheckoutStore((s) => s.shipping);

  if (!mounted) return null;

  const shippingCost = shipping?.cost ?? 0;
  const total = subtotal + shippingCost;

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
          {items.map((item) => {
            const p = getProductById(item.productId);
            if (!p) return null;
            return (
              <li key={item.productId} className="flex gap-3">
                <div className="relative h-16 w-14 rounded-[10px] overflow-hidden bg-plum-50 shrink-0">
                  <SafeImage
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                  <span className="absolute top-1 right-1 h-5 min-w-[20px] px-1 rounded-full bg-plum text-white text-[10px] flex items-center justify-center">
                    {item.qty}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-ink line-clamp-2 leading-snug">
                    {p.name}
                  </div>
                  {p.subtitle && (
                    <div className="text-xs text-ink-muted mt-0.5">
                      {p.subtitle}
                    </div>
                  )}
                </div>
                <PriceTag price={p.price * item.qty} size="sm" />
              </li>
            );
          })}
        </ul>

        <div className="space-y-3 text-sm">
          <Row label="Subtotal" value={formatIDR(subtotal)} />
          <Row
            label="Shipping"
            value={
              shipping
                ? shipping.cost === 0
                  ? "Free"
                  : formatIDR(shipping.cost)
                : "—"
            }
            helper={
              shipping ? `${shipping.courier} · ${shipping.service}` : undefined
            }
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
