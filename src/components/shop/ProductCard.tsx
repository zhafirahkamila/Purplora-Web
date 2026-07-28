"use client";
import * as React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/cn";
import { PriceTag } from "@/components/common/PriceTag";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/common/SafeImage";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import { useUiStore } from "@/lib/stores/useUiStore";
import { toast } from "@/components/ui/toaster";
import { fadeUp } from "@/lib/motion";

type Props = {
  product: Product;
  layout?: "default" | "wide";
  index?: number;
};

export function ProductCard({ product, layout = "default", index = 0 }: Props) {
  const [added, setAdded] = React.useState(false);
  const add = useCartStore((s) => s.add);
  const openCart = useUiStore((s) => s.openCart);
  const wishlisted = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    add(product.id, 1);
    setAdded(true);
    toast({
      title: "Added to bag",
      description: product.name,
      variant: "success",
    });
    setTimeout(() => setAdded(false), 1200);
    setTimeout(() => openCart(), 400);
  };

  const badge =
    product.isLimited && "Limited" ||
    product.isNew && "New" ||
    product.compareAtPrice && "Offer" ||
    product.isBestSeller && "Bestseller";

  const badgeVariant: React.ComponentProps<typeof Badge>["variant"] =
    product.isLimited ? "limited" : product.compareAtPrice ? "outline" : "soft";

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      custom={index}
      className="group"
    >
      <Link
        href={`/shop/${product.slug}`}
        className="block relative overflow-hidden rounded-[18px] bg-plum-50/60 aspect-[4/5]"
      >
        <SafeImage
          src={product.images[0]}
          alt={product.name}
          fill
          sizes={
            layout === "wide"
              ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-opacity duration-700 group-hover:opacity-0"
        />
        {product.images[1] && (
          <SafeImage
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-[1.02]"
          />
        )}

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4">
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
        )}

        {/* Wishlist */}
        <button
          type="button"
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-[0_1px_2px_rgba(46,42,51,0.06)] transition-all duration-300",
            "opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0",
            wishlisted && "!opacity-100 !translate-y-0"
          )}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              wishlisted ? "fill-plum text-plum" : "text-ink"
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={quickAdd}
            disabled={product.stock === 0}
            className={cn(
              "w-full h-11 rounded-[12px] bg-white/95 backdrop-blur-md text-ink text-xs uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(46,42,51,0.10)] hover:bg-plum hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
                Added
              </>
            ) : product.stock === 0 ? (
              "Sold out"
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                Quick add
              </>
            )}
          </button>
        </div>

        {/* Low-stock hint */}
        {product.stock > 0 && product.stock <= 5 && (
          <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.16em] bg-white/85 backdrop-blur-md px-2.5 py-1 rounded-full text-ink transition-opacity group-hover:opacity-0">
            Only {product.stock} left
          </div>
        )}
      </Link>

      <div className="mt-4 md:mt-5 px-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-[17px] leading-snug text-ink group-hover:text-plum transition-colors">
              <Link href={`/shop/${product.slug}`} className="line-clamp-1">
                {product.name}
              </Link>
            </h3>
            {product.subtitle && (
              <div className="text-xs text-ink-muted mt-0.5 line-clamp-1">
                {product.subtitle}
              </div>
            )}
          </div>
          <PriceTag
            price={product.price}
            compareAt={product.compareAtPrice}
            size="sm"
            className="shrink-0"
          />
        </div>
      </div>
    </motion.article>
  );
}
