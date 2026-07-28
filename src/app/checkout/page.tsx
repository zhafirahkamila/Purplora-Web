"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserRound, UserPlus, Loader2 } from "lucide-react";
import { Stepper } from "@/components/checkout/Stepper";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { EmptyState } from "@/components/common/EmptyState";

export default function CheckoutSignInPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);

  React.useEffect(() => {
    if (hydrated && token) {
      router.replace("/checkout/address");
    }
  }, [hydrated, token, router]);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center py-16 text-ink-muted text-sm">
        <Loader2 className="h-4 w-4 mr-2 animate-spin" strokeWidth={1.5} />
        Loading…
      </div>
    );
  }

  if (token) return null;

  if (items.length === 0) {
    return (
      <div>
        <Stepper current={0} />
        <EmptyState
          variant="cart"
          action={
            <Button asChild>
              <Link href="/shop">Browse the shop</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <Stepper current={0} />

      <header className="mb-10">
        <p className="eyebrow mb-3">Step 01</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Sign in to continue.
        </h1>
        <p className="mt-4 text-ink-muted max-w-md">
          Your bag, addresses, and order history stay with your account.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <div className="rounded-[18px] border border-line bg-white p-8">
          <div className="h-10 w-10 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-6">
            <UserRound className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-xl">Sign in</h3>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
            Return to your saved addresses and follow past orders.
          </p>
          <Button className="mt-6 w-full" size="md" asChild>
            <Link href="/login?next=/checkout/address">
              Sign in
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>

        <div className="rounded-[18px] border border-line bg-white p-8">
          <div className="h-10 w-10 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-6">
            <UserPlus className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-xl">Create an account</h3>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
            One quiet minute — an account keeps everything in one place.
          </p>
          <Button className="mt-6 w-full" size="md" variant="secondary" asChild>
            <Link href="/register?next=/checkout/address">
              Create account
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
