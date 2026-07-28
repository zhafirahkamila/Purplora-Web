"use client";
import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, ArrowRight, Package } from "lucide-react";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { useOrdersStore } from "@/lib/stores/useOrdersStore";
import { formatIDR } from "@/lib/format";

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessInner />
    </Suspense>
  );
}

function SuccessInner() {
  const sp = useSearchParams();
  const id = sp?.get("id") ?? "";
  const order = useOrdersStore((s) => s.orders.find((o) => o.id === id));
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto text-center py-8 md:py-16">
      <div className="h-16 w-16 rounded-full bg-plum-50 text-plum flex items-center justify-center mx-auto mb-8">
        <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
      </div>

      <p className="eyebrow mb-4">Order received</p>
      <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
        Thank you — quietly kept
        <br />
        <em className="italic font-light">and on its way.</em>
      </h1>

      <p className="mt-6 text-ink-muted max-w-lg mx-auto leading-relaxed">
        We've received your order and it's now awaiting verification. Once we
        confirm payment (within 1 × 24 hours), we'll begin preparing it for
        shipment.
      </p>

      <div className="mt-10 rounded-[18px] bg-white border border-line p-6 md:p-8 text-left">
        <div className="flex items-start justify-between gap-6 mb-6 pb-6 border-b border-line">
          <div>
            <div className="eyebrow mb-2">Order number</div>
            <div className="font-serif text-2xl text-ink tabular-nums">
              {id || "—"}
            </div>
          </div>
          <div className="text-right">
            <div className="eyebrow mb-2">Status</div>
            <div className="inline-flex items-center gap-2 rounded-full bg-warning/10 text-warning px-3 py-1 text-xs uppercase tracking-[0.16em]">
              Awaiting verification
            </div>
          </div>
        </div>

        <ol className="space-y-5">
          <TimelineItem
            step="01"
            title="Payment verification"
            desc="Our team confirms your proof of payment."
            active
          />
          <TimelineItem
            step="02"
            title="Prepared in atelier"
            desc="Wrapped, folded, and inspected before dispatch."
          />
          <TimelineItem
            step="03"
            title="Shipped"
            desc="Tracking number sent to your email."
          />
          <TimelineItem
            step="04"
            title="Delivered"
            desc="Kept, we hope, for a long time."
          />
        </ol>

        {order && (
          <div className="mt-8 pt-6 border-t border-line flex items-baseline justify-between">
            <span className="eyebrow">Total paid</span>
            <span className="font-serif text-xl tabular-nums text-ink">
              {formatIDR(order.total)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm text-ink-muted">
        <Mail className="h-4 w-4" strokeWidth={1.5} />
        A confirmation has been sent to your email.
      </div>

      <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <Button size="lg" asChild>
          <Link href="/shop">
            Continue browsing
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </Button>
        <Button size="lg" variant="secondary" asChild>
          <Link href={`/account/orders/${id}`}>
            <Package className="h-4 w-4" strokeWidth={1.5} />
            View order
          </Link>
        </Button>
      </div>
    </div>
  );
}

function TimelineItem({
  step,
  title,
  desc,
  active,
}: {
  step: string;
  title: string;
  desc: string;
  active?: boolean;
}) {
  return (
    <li className="flex gap-4">
      <div
        className={`h-8 w-8 rounded-full flex items-center justify-center text-[10px] tabular-nums shrink-0 ${
          active
            ? "bg-plum text-white"
            : "bg-plum-50 text-plum"
        }`}
      >
        {step}
      </div>
      <div>
        <div className="text-sm text-ink font-medium">{title}</div>
        <div className="text-xs text-ink-muted mt-0.5">{desc}</div>
      </div>
    </li>
  );
}
