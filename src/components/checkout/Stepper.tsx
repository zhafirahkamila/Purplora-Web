import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const STEPS = [
  { label: "Sign in", href: "/checkout" },
  { label: "Address", href: "/checkout/address" },
  { label: "Shipping", href: "/checkout/shipping" },
  { label: "Payment", href: "/checkout/payment" },
  { label: "Review", href: "/checkout/review" },
];

export function Stepper({ current }: { current: number }) {
  return (
    <nav aria-label="Checkout progress" className="mb-10 md:mb-14">
      <ol className="flex items-center gap-2 md:gap-3 overflow-x-auto no-scrollbar">
        {STEPS.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s.label} className="flex items-center gap-2 md:gap-3">
              <Link
                href={s.href}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 text-xs uppercase tracking-[0.16em] transition-colors whitespace-nowrap",
                  active && "text-plum",
                  done && "text-ink hover:text-plum",
                  !active && !done && "text-ink-muted/60 pointer-events-none"
                )}
              >
                <span
                  className={cn(
                    "h-6 w-6 rounded-full flex items-center justify-center text-[10px] tabular-nums transition-colors",
                    active && "bg-plum text-white",
                    done && "bg-plum-50 text-plum",
                    !active && !done && "bg-line/60 text-ink-muted"
                  )}
                >
                  {done ? (
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </Link>
              {i < STEPS.length - 1 && (
                <span
                  className={cn(
                    "h-px w-4 md:w-10",
                    done ? "bg-plum" : "bg-line"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
