import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";

export const metadata: Metadata = {
  title: "Your bag",
};

export default function CartPage() {
  return (
    <div className="container-boutique py-12 md:py-16">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Your bag" }]}
        className="mb-8"
      />
      <header className="mb-12 md:mb-14">
        <p className="eyebrow mb-4">Your selection</p>
        <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">
          The bag.
        </h1>
      </header>
      <CartClient />
    </div>
  );
}
