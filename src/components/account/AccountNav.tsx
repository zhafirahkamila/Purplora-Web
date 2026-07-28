"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Package,
  Heart,
  MapPin,
  UserRound,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/account", label: "Overview", Icon: LayoutGrid },
  { href: "/account/orders", label: "Orders", Icon: Package },
  { href: "/account/wishlist", label: "Wishlist", Icon: Heart },
  { href: "/account/addresses", label: "Addresses", Icon: MapPin },
  { href: "/account/profile", label: "Profile", Icon: UserRound },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <aside className="lg:sticky lg:top-24 self-start">
      <div className="rounded-[18px] bg-white border border-line p-2 lg:p-3">
        <nav>
          <ul className="space-y-0.5">
            {LINKS.map(({ href, label, Icon }) => {
              const active =
                pathname === href ||
                (href !== "/account" && pathname?.startsWith(href));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm transition-colors",
                      active
                        ? "bg-plum-50 text-plum"
                        : "text-ink-muted hover:bg-plum-50/60 hover:text-ink"
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="my-2 h-px bg-line" />
          <button
            type="button"
            className="w-full flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm text-ink-muted hover:bg-plum-50/60 hover:text-ink transition-colors"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.5} />
            Sign out
          </button>
        </nav>
      </div>
    </aside>
  );
}
