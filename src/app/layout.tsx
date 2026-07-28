import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteChromeHeader, SiteChromeFooter } from "@/components/layout/SiteChrome";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://purplora.studio"),
  title: {
    default: "Purplora Studio — Crafted for Every BTS Memory",
    template: "%s — Purplora Studio",
  },
  description:
    "A premium boutique of thoughtfully crafted, BTS-inspired scarves, photocards, and objects. Made with intention. Kept for a lifetime.",
  openGraph: {
    title: "Purplora Studio",
    description:
      "A premium boutique of thoughtfully crafted, BTS-inspired scarves, photocards, and objects.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <SiteChromeHeader />
        <main className="flex-1">{children}</main>
        <SiteChromeFooter />
        <Toaster />
      </body>
    </html>
  );
}
