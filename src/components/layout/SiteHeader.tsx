"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Search, Heart, ShoppingBag, User, Menu, LogOut, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartCount } from "@/lib/stores/useCartStore";
import { useWishlistCount } from "@/lib/stores/useWishlistStore";
import { useUiStore } from "@/lib/stores/useUiStore";
import { useAuthStore } from "@/lib/stores/useAuthStore";
import { useCartStore } from "@/lib/stores/useCartStore";
import { useWishlistStore } from "@/lib/stores/useWishlistStore";
import * as authApi from "@/lib/api/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toaster";
import { CartDrawer } from "./CartDrawer";
import { MobileNav } from "./MobileNav";
import { SearchDialog } from "./SearchDialog";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?filter=collections", label: "Collections" },
  { href: "/shop?filter=new", label: "New Arrivals" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();
  const openCart = useUiStore((s) => s.openCart);
  const openSearch = useUiStore((s) => s.openSearch);
  const setMobileNav = useUiStore((s) => s.setMobileNav);
  const authUser = useAuthStore((s) => s.user);
  const authToken = useAuthStore((s) => s.token);
  const logout = useAuthStore((s) => s.logout);
  const resetCart = useCartStore((s) => s.reset);
  const resetWishlist = useWishlistStore((s) => s.reset);

  const isHome = pathname === "/";
  const [scrolled, setScrolled] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    // Marks post-hydration so we can safely render client-only badges (cart /
    // wishlist counts) without an SSR mismatch. The eslint rule flags this as
    // "setState in effect body"; here that's precisely the intent — subscribe
    // to a client-only signal (hydration completed).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = isHome && !scrolled;

  const handleSignOut = async () => {
    try {
      await authApi.logout().catch(() => {});
    } finally {
      logout();
      resetCart();
      resetWishlist();
      toast({ title: "Signed out", variant: "default" });
      router.push("/");
    }
  };

  return (
    <>
      <header
        data-over-hero={overHero || undefined}
        className={cn(
          "fixed top-8 left-0 right-0 z-40 transition-all duration-300",
          overHero
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-md shadow-[0_1px_2px_rgba(46,42,51,0.04)]"
        )}
      >
        <div className="container-boutique">
          <div className="h-16 md:h-20 flex items-center justify-between gap-8">
            {/* Left — mobile menu + logo */}
            <div className="flex items-center gap-4 flex-1 md:flex-none">
              <button
                type="button"
                onClick={() => setMobileNav(true)}
                aria-label="Open menu"
                className={cn(
                  "md:hidden p-2 -ml-2 rounded-full transition-colors",
                  overHero ? "text-white" : "text-ink hover:bg-plum-50"
                )}
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <Link
                href="/"
                className="flex items-center gap-3 group"
                aria-label="Purplora Studio home"
              >
                <div className="relative h-8 w-8 md:h-9 md:w-9 shrink-0">
                  <Image
                    src="/logo.png"
                    alt=""
                    fill
                    sizes="36px"
                    className={cn(
                      "object-contain transition-opacity duration-300",
                      overHero && "brightness-0 invert"
                    )}
                    priority
                  />
                </div>
                <span
                  className={cn(
                    "font-serif text-lg md:text-xl tracking-tight leading-none transition-colors duration-300",
                    overHero ? "text-white" : "text-ink"
                  )}
                >
                  Purplora
                  <span className="font-light italic text-[0.85em] ml-1 opacity-70">
                    Studio
                  </span>
                </span>
              </Link>
            </div>

            {/* Center — nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-xs uppercase tracking-[0.18em] transition-colors duration-300 py-2",
                    overHero
                      ? "text-white/90 hover:text-white"
                      : "text-ink-muted hover:text-plum"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right — actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <IconBtn
                overHero={overHero}
                label="Search"
                onClick={openSearch}
              >
                <Search className="h-4 w-4" strokeWidth={1.5} />
              </IconBtn>
              <Link
                href="/account/wishlist"
                aria-label="Wishlist"
                className={cn(
                  "relative p-2.5 rounded-full transition-colors",
                  overHero
                    ? "text-white hover:bg-white/10"
                    : "text-ink hover:bg-plum-50 hover:text-plum"
                )}
              >
                <Heart className="h-4 w-4" strokeWidth={1.5} />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-plum text-white text-[10px] flex items-center justify-center tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <IconBtn overHero={overHero} label="Bag" onClick={openCart}>
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                {mounted && cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-plum text-white text-[10px] flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </IconBtn>
              {mounted && authToken ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Account"
                      className={cn(
                        "hidden sm:inline-flex p-2.5 rounded-full transition-colors",
                        overHero
                          ? "text-white hover:bg-white/10"
                          : "text-ink hover:bg-plum-50 hover:text-plum"
                      )}
                    >
                      <UserRound className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="text-xs text-ink-muted">Signed in as</div>
                      <div className="truncate text-sm text-ink">{authUser?.full_name || authUser?.email}</div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/account">Account</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/orders">Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/addresses">Addresses</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/account/wishlist">Wishlist</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={handleSignOut}>
                      <LogOut className="h-3.5 w-3.5 mr-2" strokeWidth={1.5} />
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  href="/login"
                  aria-label="Sign in"
                  className={cn(
                    "hidden sm:inline-flex p-2.5 rounded-full transition-colors",
                    overHero
                      ? "text-white hover:bg-white/10"
                      : "text-ink hover:bg-plum-50 hover:text-plum"
                  )}
                >
                  <User className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className={cn(isHome ? "h-0" : "h-16 md:h-20")} aria-hidden />

      <CartDrawer />
      <MobileNav />
      <SearchDialog />
    </>
  );
}

function IconBtn({
  overHero,
  label,
  onClick,
  children,
}: {
  overHero: boolean;
  label: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "relative p-2.5 rounded-full transition-colors",
        overHero
          ? "text-white hover:bg-white/10"
          : "text-ink hover:bg-plum-50 hover:text-plum"
      )}
    >
      {children}
    </button>
  );
}
