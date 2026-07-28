"use client";
import { usePathname } from "next/navigation";
import { OrderSummary } from "./OrderSummary";

export function CheckoutLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideSummary = pathname?.startsWith("/checkout/success");

  if (hideSummary) {
    return <div>{children}</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 lg:gap-16 items-start">
      <div>{children}</div>
      <OrderSummary compact className="lg:sticky lg:top-24" />
    </div>
  );
}
