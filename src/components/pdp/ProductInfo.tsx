"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, Truck, ShieldCheck, Package, Sparkles } from "lucide-react";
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
import { toast } from "@/components/ui/toaster";
import { cn } from "@/lib/cn";

export function ProductInfo({ product }: { product: Product }) {
  const [qty, setQty] = React.useState(1);
  const router = useRouter();
  const add = useCartStore((s) => s.add);
  const openCart = useUiStore((s) => s.openCart);
  const wishlisted = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const soldOut = product.stock === 0;

  const onAdd = () => {
    add(product.id, qty);
    toast({
      title: "Added to bag",
      description: `${qty} × ${product.name}`,
      variant: "success",
    });
    setTimeout(openCart, 200);
  };

  const onBuyNow = () => {
    add(product.id, qty);
    router.push("/checkout/address");
  };

  return (
    <div className="lg:pl-6">
      {/* Eyebrow row */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Link
          href={`/shop?category=${product.category}`}
          className="eyebrow hover:text-plum transition-colors"
        >
          {product.category}
        </Link>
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
          disabled={soldOut}
          onClick={onAdd}
        >
          {soldOut ? "Sold out" : "Add to bag"}
        </Button>
      </div>
      <div className="mt-3 flex items-stretch gap-3">
        <Button
          size="lg"
          variant="secondary"
          className="flex-1 h-12"
          disabled={soldOut}
          onClick={onBuyNow}
        >
          Buy now
        </Button>
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          onClick={() => toggleWishlist(product.id)}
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
          icon={<Truck className="h-4 w-4" strokeWidth={1.5} />}
          label="Ships in 1–2 days"
        />
        <ReassureItem
          icon={<Package className="h-4 w-4" strokeWidth={1.5} />}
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
              <p>
                Orders are dispatched from Jakarta within 1–2 business days via
                JNE or J&T. Standard delivery lands in 2–5 days depending on
                courier and destination.
              </p>
              <p className="mt-3">
                Silk pieces are wrapped in acid-free tissue and presented in a
                signature dust bag. Small items ship in a linen-lined kraft box.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="care">
            <AccordionTrigger>Care & keeping</AccordionTrigger>
            <AccordionContent>
              Silk should be dry-cleaned or gently hand-washed in cool water.
              Store folded, away from direct sunlight. Acrylic and paper
              pieces prefer cool, dry shelves.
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
