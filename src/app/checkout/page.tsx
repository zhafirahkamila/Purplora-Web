"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, UserRound } from "lucide-react";
import { Stepper } from "@/components/checkout/Stepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useCheckoutStore } from "@/lib/stores/useCheckoutStore";
import { EmptyState } from "@/components/common/EmptyState";

export default function CheckoutSignInPage() {
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  const items = useCartStore((s) => s.items);
  const setGuest = useCheckoutStore((s) => s.setGuest);

  if (!mounted) return null;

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

  const continueAsGuest = () => {
    setGuest(true);
    router.push("/checkout/address");
  };

  return (
    <div>
      <Stepper current={0} />

      <header className="mb-10">
        <p className="eyebrow mb-3">Step 01</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          Sign in, or continue as a guest.
        </h1>
        <p className="mt-4 text-ink-muted max-w-md">
          Either way, your order will find you.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Guest */}
        <div className="rounded-[18px] border border-line bg-white p-8">
          <div className="h-10 w-10 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-6">
            <UserRound className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-xl">Continue as a guest</h3>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
            Place your order without creating an account. Order updates arrive
            by email.
          </p>
          <Button
            className="mt-6 w-full"
            size="md"
            variant="primary"
            onClick={continueAsGuest}
          >
            Continue
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>

        {/* Sign in (stub) */}
        <form
          className="rounded-[18px] border border-line bg-white p-8"
          onSubmit={(e) => {
            e.preventDefault();
            setGuest(false);
            router.push("/checkout/address");
          }}
        >
          <div className="h-10 w-10 rounded-full bg-plum-50 text-plum flex items-center justify-center mb-6">
            <Lock className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <h3 className="font-serif text-xl">Sign in</h3>
          <p className="mt-2 text-sm text-ink-muted">
            Access saved addresses and order history.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <Label htmlFor="ck-email">Email</Label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <Input
                  id="ck-email"
                  type="email"
                  placeholder="your@email.com"
                  className="pl-11"
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="ck-password">Password</Label>
              <Input
                id="ck-password"
                type="password"
                placeholder="••••••••"
                required
              />
            </div>
          </div>
          <Button className="mt-6 w-full" size="md" variant="secondary">
            Sign in & continue
          </Button>
          <p className="mt-4 text-xs text-ink-muted text-center">
            No account?{" "}
            <Link href="/register" className="text-plum hover:underline">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
