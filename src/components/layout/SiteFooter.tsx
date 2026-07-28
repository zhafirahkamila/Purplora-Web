import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  );
}
function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.87a8.16 8.16 0 0 0 4.77 1.52V6.94a4.85 4.85 0 0 1-1.84-.25Z" />
    </svg>
  );
}
function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 8.5c0-1.6-.2-2.7-.5-3.3-.4-.7-1-1.2-1.7-1.4C18.4 3.5 12 3.5 12 3.5s-6.4 0-7.8.3c-.7.2-1.3.7-1.7 1.4-.3.6-.5 1.7-.5 3.3v7c0 1.6.2 2.7.5 3.3.4.7 1 1.2 1.7 1.4 1.4.3 7.8.3 7.8.3s6.4 0 7.8-.3c.7-.2 1.3-.7 1.7-1.4.3-.6.5-1.7.5-3.3v-7Z" />
      <path d="M10 15V9l5 3-5 3Z" fill="currentColor" />
    </svg>
  );
}

const COLS = [
  {
    title: "Store",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "New Arrivals", href: "/shop?filter=new" },
      { label: "Best Sellers", href: "/shop?sort=best-sellers" },
      { label: "Collections", href: "/shop?filter=collections" },
      { label: "Limited Editions", href: "/shop?category=limited" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Order Status", href: "/account/orders" },
      { label: "Shipping", href: "/about#shipping" },
      { label: "Returns", href: "/about#returns" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/about#faq" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy", href: "/about#privacy" },
      { label: "Terms", href: "/about#terms" },
      { label: "Payment Terms", href: "/about#payment" },
      { label: "Warranty", href: "/about#warranty" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-boutique py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Brand + newsletter */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-8 w-8">
                <Image
                  src="/logo.png"
                  alt=""
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xl text-ink tracking-tight">
                Purplora <span className="italic font-light text-[0.85em] opacity-70">Studio</span>
              </span>
            </Link>
            <p className="mt-6 text-sm text-ink-muted leading-relaxed max-w-md">
              A quiet boutique of thoughtfully crafted objects — silk, paper, and
              small things made in intention of the memories they hold.
            </p>

            <div className="mt-10 max-w-md">
              <div className="eyebrow mb-3">Letters from the atelier</div>
              <form className="flex items-stretch gap-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1"
                  aria-label="Email address"
                />
                <Button type="submit" size="md">
                  Subscribe
                </Button>
              </form>
              <p className="mt-3 text-xs text-ink-muted">
                One quiet letter each month. No noise, ever.
              </p>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {COLS.map((col) => (
              <div key={col.title}>
                <h4 className="eyebrow mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-ink-muted hover:text-plum transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} Purplora Studio. A fanmade boutique. All
            names and lyrical references belong to their respective owners.
          </p>
          <div className="flex items-center gap-1">
            <SocialLink href="https://instagram.com/purplora.studio" label="Instagram">
              <InstagramIcon className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="https://tiktok.com/@purplora.studio" label="TikTok">
              <TikTokIcon className="h-4 w-4" />
            </SocialLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-2.5 rounded-full text-ink-muted hover:text-plum hover:bg-plum-50 transition-colors"
    >
      {children}
    </Link>
  );
}
