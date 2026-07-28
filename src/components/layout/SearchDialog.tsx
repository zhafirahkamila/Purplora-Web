"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUiStore } from "@/lib/stores/useUiStore";
import { PRODUCTS } from "@/lib/data/products";
import { PriceTag } from "@/components/common/PriceTag";
import { SafeImage } from "@/components/common/SafeImage";

const QUICK = [
  { label: "Silk scarves", href: "/shop?category=scarves" },
  { label: "Photocards", href: "/shop?category=photocards" },
  { label: "Limited editions", href: "/shop?category=limited" },
  { label: "Gifts under IDR 200k", href: "/shop?maxPrice=200000" },
];

export function SearchDialog() {
  const open = useUiStore((s) => s.searchOpen);
  const setSearch = useUiStore((s) => s.setSearch);
  const [q, setQ] = React.useState("");
  const router = useRouter();

  const results = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.subtitle?.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)) ||
        p.category.includes(query)
    ).slice(0, 6);
  }, [q]);

  return (
    <Dialog open={open} onOpenChange={setSearch}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <DialogTitle className="sr-only">Search</DialogTitle>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) {
              router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
              setSearch(false);
            }
          }}
          className="flex items-center gap-3 px-6 py-5 border-b border-line"
        >
          <Search className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search silk, photocards, keyrings…"
            className="flex-1 bg-transparent text-base placeholder:text-ink-muted/70 focus:outline-none"
          />
          <kbd className="hidden sm:inline text-[10px] uppercase tracking-widest text-ink-muted border border-line rounded px-1.5 py-0.5">
            Esc
          </kbd>
        </form>

        <div className="max-h-[60vh] overflow-y-auto no-scrollbar">
          {q.trim() ? (
            results.length ? (
              <ul className="py-2">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/shop/${p.slug}`}
                      onClick={() => setSearch(false)}
                      className="flex items-center gap-4 px-6 py-3 hover:bg-plum-50/50 transition-colors"
                    >
                      <div className="relative h-12 w-10 rounded-md overflow-hidden bg-plum-50 shrink-0">
                        <SafeImage
                          src={p.images[0]}
                          alt={p.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-ink truncate">{p.name}</div>
                        <div className="text-xs text-ink-muted capitalize">
                          {p.category}
                        </div>
                      </div>
                      <PriceTag price={p.price} size="sm" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="py-14 text-center text-sm text-ink-muted">
                Nothing matches "{q}". Try another word.
              </div>
            )
          ) : (
            <div className="px-6 py-6">
              <div className="eyebrow mb-4">Quick paths</div>
              <div className="flex flex-wrap gap-2">
                {QUICK.map((c) => (
                  <Link
                    key={c.label}
                    href={c.href}
                    onClick={() => setSearch(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-ink hover:border-plum hover:text-plum transition-colors"
                  >
                    {c.label}
                    <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
