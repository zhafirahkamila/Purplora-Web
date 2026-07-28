"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useUiStore } from "@/lib/stores/useUiStore";

const LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=scarves", label: "Scarves" },
  { href: "/shop?category=photocards", label: "Photocards" },
  { href: "/shop?category=acrylic", label: "Acrylic & Keyrings" },
  { href: "/shop?category=limited", label: "Limited Editions" },
];

const SECONDARY = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "Account" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/wishlist", label: "Wishlist" },
];

export function MobileNav() {
  const open = useUiStore((s) => s.mobileNavOpen);
  const set = useUiStore((s) => s.setMobileNav);

  return (
    <Sheet open={open} onOpenChange={set}>
      <SheetContent side="left" className="p-0">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-3">
            <div className="relative h-6 w-6">
              <Image src="/logo.png" alt="" fill sizes="24px" className="object-contain" />
            </div>
            Purplora <span className="italic font-light opacity-70 text-[0.85em]">Studio</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-6 py-6">
          <div className="eyebrow mb-4">Shop</div>
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => set(false)}
                  className="block py-3 font-serif text-2xl text-ink hover:text-plum transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="eyebrow mt-10 mb-4">More</div>
          <ul className="space-y-1">
            {SECONDARY.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => set(false)}
                  className="block py-2 text-sm text-ink-muted hover:text-plum transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
