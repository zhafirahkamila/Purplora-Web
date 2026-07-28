"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/common/PriceTag";
import { EmptyState } from "@/components/common/EmptyState";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { getProductById } from "@/lib/data/products";
import { SafeImage } from "@/components/common/SafeImage";
import { PreOrderNote } from "@/components/common/PreOrderNote";
import { formatIDR } from "@/lib/format";

export function CartClient() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartSubtotal();

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <EmptyState
        variant="cart"
        action={
          <Button size="lg" asChild>
            <Link href="/shop">Browse the shop</Link>
          </Button>
        }
      />
    );
  }

  const estShipping = subtotal > 500000 ? 0 : 22000;
  const total = subtotal + estShipping;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 lg:gap-16">
      <div>
        <div className="hidden md:grid grid-cols-[1fr_120px_120px_40px] gap-6 pb-4 border-b border-line eyebrow">
          <span>Piece</span>
          <span className="text-center">Quantity</span>
          <span className="text-right">Total</span>
          <span />
        </div>
        <ul>
          {items.map((item) => {
            const p = getProductById(item.productId);
            if (!p) return null;
            return (
              <li
                key={item.productId}
                className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr_120px_120px_40px] gap-4 md:gap-6 py-6 border-b border-line items-center"
              >
                <Link
                  href={`/shop/${p.slug}`}
                  className="relative h-24 w-20 md:h-28 md:w-24 rounded-[14px] overflow-hidden bg-plum-50"
                >
                  <SafeImage
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={`/shop/${p.slug}`}
                    className="font-serif text-lg text-ink hover:text-plum transition-colors leading-snug"
                  >
                    {p.name}
                  </Link>
                  {p.subtitle && (
                    <div className="text-sm text-ink-muted mt-1">
                      {p.subtitle}
                    </div>
                  )}
                  <div className="mt-2 md:hidden">
                    <PriceTag price={p.price} size="sm" />
                  </div>

                  {/* Mobile qty + remove */}
                  <div className="mt-4 flex items-center justify-between md:hidden">
                    <QtyControl
                      value={item.qty}
                      onChange={(n) => updateQty(item.productId, n)}
                    />
                    <div className="flex items-center gap-4">
                      <PriceTag price={p.price * item.qty} size="sm" />
                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() => remove(item.productId)}
                        className="text-ink-muted hover:text-error p-1"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
                {/* Desktop cells */}
                <div className="hidden md:flex justify-center">
                  <QtyControl
                    value={item.qty}
                    onChange={(n) => updateQty(item.productId, n)}
                  />
                </div>
                <div className="hidden md:block text-right">
                  <PriceTag price={p.price * item.qty} size="md" />
                </div>
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => remove(item.productId)}
                  className="hidden md:flex justify-end text-ink-muted hover:text-error p-1"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <Link
            href="/shop"
            className="text-sm text-plum hover:text-plum-700 inline-flex items-center gap-2"
          >
            ← Continue shopping
          </Link>
        </div>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-24 self-start">
        <div className="rounded-[18px] bg-white border border-line p-8">
          <h2 className="font-serif text-2xl text-ink">Order summary</h2>
          <dl className="mt-6 space-y-4 text-sm">
            <Row label="Subtotal" value={formatIDR(subtotal)} />
            <Row
              label="Estimated shipping"
              value={estShipping === 0 ? "Free" : formatIDR(estShipping)}
              helper={
                subtotal <= 500000
                  ? `Free shipping over ${formatIDR(500000)}`
                  : undefined
              }
            />
            <div className="h-px bg-line my-2" />
            <div className="flex items-baseline justify-between">
              <dt className="eyebrow">Total</dt>
              <dd className="font-serif text-2xl tabular-nums text-ink">
                {formatIDR(total)}
              </dd>
            </div>
          </dl>

          <PreOrderNote className="mt-6" />

          <Button size="lg" className="w-full mt-6" asChild>
            <Link href="/checkout/address">
              Proceed to checkout
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>

          <p className="mt-4 text-xs text-ink-muted text-center">
            Taxes calculated at checkout · Secure payment
          </p>
        </div>

        <div className="mt-6 text-xs text-ink-muted text-center">
          Need help? <Link href="/contact" className="text-plum hover:underline">Talk to the atelier →</Link>
        </div>
      </aside>
    </div>
  );
}

function QtyControl({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="inline-flex items-center border border-line rounded-full h-10">
      <button
        type="button"
        aria-label="Decrease"
        onClick={() => onChange(value - 1)}
        className="h-10 w-10 flex items-center justify-center text-ink-muted hover:text-plum"
      >
        <Minus className="h-3 w-3" strokeWidth={1.5} />
      </button>
      <span className="w-8 text-center text-xs tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        onClick={() => onChange(value + 1)}
        className="h-10 w-10 flex items-center justify-center text-ink-muted hover:text-plum"
      >
        <Plus className="h-3 w-3" strokeWidth={1.5} />
      </button>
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
        <dt className="text-ink-muted">{label}</dt>
        {helper && <div className="text-xs text-ink-muted mt-0.5">{helper}</div>}
      </div>
      <dd className="text-ink tabular-nums">{value}</dd>
    </div>
  );
}
