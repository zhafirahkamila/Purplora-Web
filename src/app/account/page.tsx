"use client";
import * as React from "react";
import Link from "next/link";
import { Package, Heart, MapPin, ArrowRight } from "lucide-react";
import { useOrdersStore } from "@/lib/stores/useOrdersStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import { formatIDR, formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AccountPage() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const orders = useOrdersStore((s) => s.orders);
  const wishCount = useWishlistStore((s) => s.ids.length);

  const latest = orders[0];

  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow mb-3">Your studio</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Welcome back.
        </h1>
        <p className="mt-4 text-ink-muted max-w-lg">
          A quiet space to view your orders, the pieces you've saved, and the
          address we deliver to.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <StatCard
          icon={<Package className="h-4 w-4" strokeWidth={1.5} />}
          label="Orders"
          value={mounted ? orders.length : 0}
          href="/account/orders"
        />
        <StatCard
          icon={<Heart className="h-4 w-4" strokeWidth={1.5} />}
          label="Saved pieces"
          value={mounted ? wishCount : 0}
          href="/account/wishlist"
        />
        <StatCard
          icon={<MapPin className="h-4 w-4" strokeWidth={1.5} />}
          label="Addresses"
          value={"—"}
          href="/account/addresses"
        />
      </div>

      <section className="rounded-[18px] border border-line bg-white p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif text-2xl text-ink">Latest order</h3>
          <Link
            href="/account/orders"
            className="text-xs uppercase tracking-[0.16em] text-plum hover:text-plum-700"
          >
            View all →
          </Link>
        </div>

        {mounted && latest ? (
          <Link
            href={`/account/orders/${latest.id}`}
            className="flex items-center justify-between p-5 rounded-[14px] border border-line hover:border-plum-300 transition-colors"
          >
            <div>
              <div className="font-serif text-lg text-ink">{latest.id}</div>
              <div className="text-xs text-ink-muted mt-1">
                Placed {formatDate(latest.createdAt)} · {latest.items.length}{" "}
                {latest.items.length === 1 ? "piece" : "pieces"}
              </div>
            </div>
            <div className="flex items-center gap-6">
              <span className="tabular-nums text-ink">
                {formatIDR(latest.total)}
              </span>
              <Badge variant="warning">Awaiting</Badge>
              <ArrowRight
                className="h-4 w-4 text-ink-muted"
                strokeWidth={1.5}
              />
            </div>
          </Link>
        ) : (
          <div className="py-10 text-center">
            <p className="text-sm text-ink-muted">
              No orders yet. When you place your first order, it will appear
              here.
            </p>
            <Button className="mt-6" size="md" variant="secondary" asChild>
              <Link href="/shop">Browse the shop</Link>
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between rounded-[18px] border border-line bg-white p-5 hover:border-plum-300 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="h-9 w-9 rounded-full bg-plum-50 text-plum flex items-center justify-center">
          {icon}
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.16em] text-ink-muted">
            {label}
          </div>
          <div className="font-serif text-2xl text-ink mt-0.5">{value}</div>
        </div>
      </div>
      <ArrowRight
        className="h-4 w-4 text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity"
        strokeWidth={1.5}
      />
    </Link>
  );
}
