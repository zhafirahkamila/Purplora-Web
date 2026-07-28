"use client";
import * as React from "react";
import Link from "next/link";
import { Minus, Plus, X, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/common/PriceTag";
import { EmptyState } from "@/components/common/EmptyState";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { SafeImage } from "@/components/common/SafeImage";
import { PreOrderNote } from "@/components/common/PreOrderNote";
import { formatIDR } from "@/lib/format";
import { SHIPPING_FEE } from "@/lib/shipping";
import { toast } from "@/components/ui/toaster";
import { ApiError } from "@/lib/api/client";

export function CartClient() {
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);
  const items = useCartStore((s) => s.items);
  const loading = useCartStore((s) => s.loading);
  const updateQty = useCartStore((s) => s.updateQty);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartSubtotal();

  const [pending, setPending] = React.useState<Record<number, boolean>>({});

  const change = async (id: number, next: number) => {
    setPending((p) => ({ ...p, [id]: true }));
    try {
      await updateQty(id, next);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't update quantity.";
      toast({ title: message, variant: "error" });
    } finally {
      setPending((p) => ({ ...p, [id]: false }));
    }
  };

  const drop = async (id: number) => {
    setPending((p) => ({ ...p, [id]: true }));
    try {
      await remove(id);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't remove item.";
      toast({ title: message, variant: "error" });
    } finally {
      setPending((p) => ({ ...p, [id]: false }));
    }
  };

  if (!hydrated) return null;

  if (!token) {
    return (
      <EmptyState
        variant="cart"
        title="Sign in to view your bag"
        description="Your bag travels with your account so it's always waiting when you return."
        action={
          <Button size="lg" asChild>
            <Link href="/login?next=/cart">Sign in</Link>
          </Button>
        }
      />
    );
  }

  if (loading && items.length === 0) {
    return (
      <div className="flex items-center justify-center py-24 text-ink-muted">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
        Loading your bag…
      </div>
    );
  }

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

  const total = subtotal + SHIPPING_FEE;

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
            const isPending = pending[item.id];
            const href = item.slug ? `/shop/${item.slug}` : "/shop";
            return (
              <li
                key={item.id}
                className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr_120px_120px_40px] gap-4 md:gap-6 py-6 border-b border-line items-center"
              >
                <Link
                  href={href}
                  className="relative h-24 w-20 md:h-28 md:w-24 rounded-[14px] overflow-hidden bg-plum-50"
                >
                  <SafeImage
                    src={item.thumbnail}
                    alt={item.productName}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={href}
                    className="font-serif text-lg text-ink hover:text-plum transition-colors leading-snug"
                  >
                    {item.productName}
                  </Link>
                  {item.options.length > 0 && (
                    <div className="text-xs text-ink-muted mt-1">
                      {item.options.map((o) => `${o.name}: ${o.value}`).join(" · ")}
                    </div>
                  )}
                  <div className="mt-2 md:hidden">
                    <PriceTag price={item.price} size="sm" />
                  </div>

                  {/* Mobile qty + remove */}
                  <div className="mt-4 flex items-center justify-between md:hidden">
                    <QtyControl
                      value={item.quantity}
                      onChange={(n) => change(item.id, n)}
                      disabled={isPending}
                    />
                    <div className="flex items-center gap-4">
                      <PriceTag price={item.price * item.quantity} size="sm" />
                      <button
                        type="button"
                        aria-label="Remove"
                        onClick={() => drop(item.id)}
                        disabled={isPending}
                        className="text-ink-muted hover:text-error p-1 disabled:opacity-50"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </div>
                {/* Desktop cells */}
                <div className="hidden md:flex justify-center">
                  <QtyControl
                    value={item.quantity}
                    onChange={(n) => change(item.id, n)}
                    disabled={isPending}
                  />
                </div>
                <div className="hidden md:block text-right">
                  <PriceTag price={item.price * item.quantity} size="md" />
                </div>
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => drop(item.id)}
                  disabled={isPending}
                  className="hidden md:flex justify-end text-ink-muted hover:text-error p-1 disabled:opacity-50"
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
            <Row label="Shipping" value={formatIDR(SHIPPING_FEE)} helper="Flat rate" />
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
  disabled,
}: {
  value: number;
  onChange: (n: number) => void;
  disabled?: boolean;
}) {
  return (
    <div className="inline-flex items-center border border-line rounded-full h-10">
      <button
        type="button"
        aria-label="Decrease"
        onClick={() => onChange(value - 1)}
        disabled={disabled}
        className="h-10 w-10 flex items-center justify-center text-ink-muted hover:text-plum disabled:opacity-50"
      >
        <Minus className="h-3 w-3" strokeWidth={1.5} />
      </button>
      <span className="w-8 text-center text-xs tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        onClick={() => onChange(value + 1)}
        disabled={disabled}
        className="h-10 w-10 flex items-center justify-center text-ink-muted hover:text-plum disabled:opacity-50"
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
