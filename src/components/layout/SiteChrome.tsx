"use client";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function SiteChromeHeader() {
  const pathname = usePathname();
  if (pathname?.startsWith("/checkout")) return null;
  return <SiteHeader />;
}

export function SiteChromeFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/checkout")) return null;
  return <SiteFooter />;
}
