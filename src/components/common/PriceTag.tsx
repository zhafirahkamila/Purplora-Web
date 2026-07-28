import { cn } from "@/lib/cn";
import { formatIDR } from "@/lib/format";

type Props = {
  price: number;
  compareAt?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function PriceTag({ price, compareAt, size = "md", className }: Props) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-medium text-ink tabular-nums",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "text-xl"
        )}
      >
        {formatIDR(price)}
      </span>
      {compareAt && compareAt > price && (
        <span
          className={cn(
            "line-through text-ink-muted/70 tabular-nums",
            size === "sm" && "text-xs",
            size === "md" && "text-sm",
            size === "lg" && "text-base"
          )}
        >
          {formatIDR(compareAt)}
        </span>
      )}
    </span>
  );
}
