import Link from "next/link";
import Image from "next/image";
import { CheckoutLayoutClient } from "@/components/checkout/CheckoutLayoutClient";

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory">
      <div className="border-b border-line bg-white">
        <div className="container-boutique h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="relative h-8 w-8">
              <Image src="/logo.png" alt="" fill sizes="32px" className="object-contain" />
            </div>
            <span className="font-serif text-lg text-ink tracking-tight">
              Purplora <span className="italic font-light opacity-70 text-[0.85em]">Studio</span>
            </span>
          </Link>
          <div className="text-xs uppercase tracking-[0.18em] text-ink-muted">
            Secure checkout
          </div>
        </div>
      </div>

      <div className="container-boutique py-10 md:py-16">
        <CheckoutLayoutClient>{children}</CheckoutLayoutClient>
      </div>
    </div>
  );
}
