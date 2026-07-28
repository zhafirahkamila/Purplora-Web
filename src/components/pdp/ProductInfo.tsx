"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, ShieldCheck, Package, Sparkles } from "lucide-react";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PriceTag } from "@/components/common/PriceTag";
import { QuantitySelector } from "./QuantitySelector";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import { useUiStore } from "@/lib/stores/useUiStore";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { toast } from "@/components/ui/toaster";
import { cn } from "@/lib/cn";
import { FULFILLMENT } from "@/lib/data/fulfillment";
import { ApiError } from "@/lib/api/client";

export function ProductInfo({ product }: { product: Product }) {
  const [qty, setQty] = React.useState(1);
  const [busy, setBusy] = React.useState(false);
  const router = useRouter();
  const addToCart = useCartStore((s) => s.add);
  const openCart = useUiStore((s) => s.openCart);
  const wishlisted = useWishlistStore((s) =>
    s.items.some((i) => i.productId === product.id)
  );
  const addWish = useWishlistStore((s) => s.add);
  const removeWish = useWishlistStore((s) => s.remove);
  const token = useAuthStore((s) => s.token);

  const soldOut = product.stock === 0;

  const requireAuth = () => {
    if (token) return true;
    router.push(`/login?next=/shop/${product.slug}`);
    toast({ title: "Sign in to continue", variant: "default" });
    return false;
  };

  const onAdd = async () => {
    if (!requireAuth()) return;
    try {
      setBusy(true);
      await addToCart(product.id, qty);
      toast({
        title: "Added to bag",
        description: `${qty} × ${product.name}`,
        variant: "success",
      });
      setTimeout(openCart, 200);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't add to bag.";
      toast({ title: message, variant: "error" });
    } finally {
      setBusy(false);
    }
  };

  const onBuyNow = async () => {
    if (!requireAuth()) return;
    try {
      setBusy(true);
      await addToCart(product.id, qty);
      router.push("/checkout/address");
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't add to bag.";
      toast({ title: message, variant: "error" });
    } finally {
      setBusy(false);
    }
  };

  const onToggleWishlist = async () => {
    if (!requireAuth()) return;
    try {
      if (wishlisted) await removeWish(product.id);
      else await addWish(product.id);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : "Couldn't update wishlist.";
      toast({ title: message, variant: "error" });
    }
  };

  return (
    <div className="lg:pl-6">
      {/* Eyebrow row */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {product.categorySlug ? (
          <Link
            href={`/shop?categorySlug=${product.categorySlug}`}
            className="eyebrow hover:text-plum transition-colors"
          >
            {product.categoryName ?? product.categorySlug}
          </Link>
        ) : product.categoryName ? (
          <span className="eyebrow">{product.categoryName}</span>
        ) : null}
        {product.isLimited && <Badge variant="limited">Limited</Badge>}
        {product.isNew && !product.isLimited && (
          <Badge variant="soft">New</Badge>
        )}
        {product.isBestSeller && !product.isLimited && !product.isNew && (
          <Badge variant="soft">Bestseller</Badge>
        )}
      </div>

      <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight text-ink">
        {product.name}
      </h1>
      {product.subtitle && (
        <p className="mt-2 text-lg text-ink-muted italic font-serif">
          {product.subtitle}
        </p>
      )}

      <div className="mt-6">
        <PriceTag price={product.price} compareAt={product.compareAtPrice} size="lg" />
      </div>

      <div className="mt-6 h-px bg-line" />

      <p className="mt-6 text-[15px] leading-relaxed text-ink-muted">
        {product.description}
      </p>

      {product.details && product.details.length > 0 && (
        <ul className="mt-5 space-y-1.5">
          {product.details.map((d) => (
            <li
              key={d}
              className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed"
            >
              <span className="mt-2 h-1 w-1 rounded-full bg-plum shrink-0" />
              {d}
            </li>
          ))}
        </ul>
      )}

      {/* Spec rows */}
      {(product.material || product.size || product.weight) && (
        <dl className="mt-8 grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
          {product.material && (
            <>
              <dt className="text-ink-muted">Material</dt>
              <dd className="text-ink">{product.material}</dd>
            </>
          )}
          {product.size && (
            <>
              <dt className="text-ink-muted">Size</dt>
              <dd className="text-ink">{product.size}</dd>
            </>
          )}
          {product.weight && (
            <>
              <dt className="text-ink-muted">Weight</dt>
              <dd className="text-ink">{product.weight}</dd>
            </>
          )}
        </dl>
      )}

      {/* Stock */}
      <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            soldOut ? "bg-error" : product.stock <= 5 ? "bg-warning" : "bg-success"
          )}
        />
        <span className="text-ink-muted">
          {soldOut
            ? "Sold out"
            : product.stock <= 5
            ? `Only ${product.stock} left`
            : "In stock"}
        </span>
      </div>

      {/* CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-stretch gap-3">
        <QuantitySelector value={qty} onChange={setQty} max={product.stock || 1} />
        <Button
          size="lg"
          className="flex-1 h-12"
          disabled={soldOut || busy}
          onClick={onAdd}
        >
          {soldOut ? "Sold out" : busy ? "Adding…" : "Add to bag"}
        </Button>
      </div>
      <div className="mt-3 flex items-stretch gap-3">
        <Button
          size="lg"
          variant="secondary"
          className="flex-1 h-12"
          disabled={soldOut || busy}
          onClick={onBuyNow}
        >
          Buy now
        </Button>
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          onClick={onToggleWishlist}
          className={cn(
            "h-12 w-12 rounded-[14px] border border-line flex items-center justify-center transition-colors",
            wishlisted
              ? "bg-plum text-white border-plum"
              : "text-ink hover:text-plum hover:border-plum"
          )}
        >
          <Heart
            className={cn("h-4 w-4", wishlisted && "fill-current")}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Reassurance rail */}
      <ul className="mt-10 grid grid-cols-3 gap-4 text-xs text-ink-muted border-t border-line pt-8">
        <ReassureItem
          icon={<Package className="h-4 w-4" strokeWidth={1.5} />}
          label={FULFILLMENT.pdpRail}
        />
        <ReassureItem
          icon={<Sparkles className="h-4 w-4" strokeWidth={1.5} />}
          label="Signature packaging"
        />
        <ReassureItem
          icon={<ShieldCheck className="h-4 w-4" strokeWidth={1.5} />}
          label="Quality assured"
        />
      </ul>

      {/* Accordions */}
      <div className="mt-10">
        <Accordion type="single" collapsible defaultValue="shipping">
          <AccordionItem value="shipping">
            <AccordionTrigger>Shipping & delivery</AccordionTrigger>
            <AccordionContent>
              <p>{FULFILLMENT.pdpAccordion.paragraph1}</p>
              <p className="mt-3">{FULFILLMENT.pdpAccordion.paragraph2}</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="care">
            <AccordionTrigger>Care & keeping</AccordionTrigger>
            <AccordionContent>
             Hand-wash silk scarves gently in cold water and air dry away
             from direct sunlight. Store paper goods in a cool, dry place,
             and clean acrylic pieces with a soft cloth to help preserve their finish.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="returns">
            <AccordionTrigger>Returns</AccordionTrigger>
            <AccordionContent>
              We accept returns on unused, in-condition pieces within 7 days of
              delivery. Limited editions are final sale.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <p className="mt-8 text-xs text-ink-muted flex items-center gap-2">
        <Sparkles className="h-3 w-3" strokeWidth={1.5} />
        Handled by our small team — every order is inspected before it leaves.
      </p>
    </div>
  );
}

function ReassureItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <li className="flex flex-col items-start gap-2 text-left">
      <span className="text-plum">{icon}</span>
      <span className="leading-snug">{label}</span>
    </li>
  );
}
