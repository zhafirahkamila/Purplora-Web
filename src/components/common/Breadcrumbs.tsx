import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted",
        className
      )}
    >
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={`${c.label}-${i}`} className="flex items-center gap-2">
            {c.href && !last ? (
              <Link href={c.href} className="hover:text-plum transition-colors">
                {c.label}
              </Link>
            ) : (
              <span className={cn(last && "text-ink")}>{c.label}</span>
            )}
            {!last && <ChevronRight className="h-3 w-3 opacity-60" strokeWidth={1.5} />}
          </span>
        );
      })}
    </nav>
  );
}
