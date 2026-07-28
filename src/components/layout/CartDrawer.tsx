"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/common/PriceTag";
import { useCartStore, useCartSubtotal } from "@/lib/stores/useCartStore";
import { useUiStore } from "@/lib/stores/useUiStore";
import { getProductById } from "@/lib/data/products";
import { SafeImage } from "@/components/common/SafeImage";

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen);
  const setCart = useUiStore((s) => s.setCart);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartSubtotal();

  return (
    <Sheet open={open} onOpenChange={setCart}>
      <SheetContent side="right" className="p-0">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-3">
            <ShoppingBag className="h-4 w-4 text-plum" strokeWidth={1.5} />
            Your bag
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="h-16 w-16 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-6">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.25} />
            </div>
            <h4 className="font-serif text-xl">Your bag is quiet</h4>
            <p className="mt-2 text-sm text-ink-muted max-w-[240px]">
              Discover our current chapter and choose a piece to hold.
            </p>
            <Button
              className="mt-6"
              variant="secondary"
              onClick={() => setCart(false)}
              asChild
            >
              <Link href="/shop">Browse shop</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5 no-scrollbar">
              {items.map((item) => {
                const p = getProductById(item.productId);
                if (!p) return null;
                return (
                  <div key={item.productId} className="flex gap-4">
                    <Link
                      href={`/shop/${p.slug}`}
                      onClick={() => setCart(false)}
                      className="relative h-24 w-20 rounded-[12px] overflow-hidden bg-plum-50 shrink-0"
                    >
                      <SafeImage
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0 flex flex-col">
                      <Link
                        href={`/shop/${p.slug}`}
                        onClick={() => setCart(false)}
                        className="font-serif text-[15px] text-ink hover:text-plum transition-colors line-clamp-2 leading-snug"
                      >
                        {p.name}
                      </Link>
                      {p.subtitle && (
                        <div className="text-xs text-ink-muted mt-0.5">
                          {p.subtitle}
                        </div>
                      )}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center border border-line rounded-full">
                          <button
                            type="button"
                            aria-label="Decrease"
                            onClick={() =>
                              updateQty(item.productId, item.qty - 1)
                            }
                            className="h-7 w-7 flex items-center justify-center text-ink-muted hover:text-plum"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="text-xs w-6 text-center tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase"
                            onClick={() =>
                              updateQty(item.productId, item.qty + 1)
                            }
                            className="h-7 w-7 flex items-center justify-center text-ink-muted hover:text-plum"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>
                        <PriceTag price={p.price * item.qty} size="sm" />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(item.productId)}
                      aria-label="Remove"
                      className="text-ink-muted hover:text-error self-start p-1"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                );
              })}
            </div>

            <SheetFooter>
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Subtotal
                </span>
                <PriceTag price={subtotal} size="lg" />
              </div>
              <p className="text-xs text-ink-muted mb-4">
                Shipping and taxes calculated at checkout.
              </p>
              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setCart(false)}
                  asChild
                >
                  <Link href="/checkout/address">Checkout</Link>
                </Button>
                <Button
                  size="md"
                  variant="ghost"
                  onClick={() => setCart(false)}
                  asChild
                >
                  <Link href="/cart">View bag</Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
