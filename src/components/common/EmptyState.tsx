import * as React from "react";
import {
  ShoppingBag,
  Heart,
  Package,
  Search,
  Sparkles,
  Compass,
} from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "cart" | "wishlist" | "orders" | "search" | "products" | "notFound";

type Props = {
  variant?: Variant;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

const map: Record<
  Variant,
  { Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; title: string; desc: string }
> = {
  cart: {
    Icon: ShoppingBag,
    title: "Your cart is quiet.",
    desc: "Nothing has been chosen yet. Discover our current chapter and add a piece to hold.",
  },
  wishlist: {
    Icon: Heart,
    title: "No pieces saved.",
    desc: "Save a piece for later — it will wait for you here.",
  },
  orders: {
    Icon: Package,
    title: "No orders yet.",
    desc: "When you place your first order, it will appear here with tracking updates.",
  },
  search: {
    Icon: Search,
    title: "Nothing to show.",
    desc: "We couldn't find anything matching that search. Try another word or browse the shop.",
  },
  products: {
    Icon: Sparkles,
    title: "Nothing here — for now.",
    desc: "Refine your filters or explore another collection.",
  },
  notFound: {
    Icon: Compass,
    title: "This page has slipped away.",
    desc: "The address you followed may be outdated. Return to the shop to keep browsing.",
  },
};

export function EmptyState({
  variant = "cart",
  title,
  description,
  action,
  className,
}: Props) {
  const { Icon, title: t, desc: d } = map[variant];
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-24 px-6",
        className
      )}
    >
      <div className="h-20 w-20 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-8">
        <Icon width={28} height={28} strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-3xl text-ink max-w-md">{title ?? t}</h3>
      <p className="mt-3 text-sm text-ink-muted max-w-md leading-relaxed">
        {description ?? d}
      </p>
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
