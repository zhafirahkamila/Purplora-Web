import { Package } from "lucide-react";
import { FULFILLMENT } from "@/lib/data/fulfillment";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  includeTaxesLine?: boolean;
};

export function PreOrderNote({ className, includeTaxesLine = false }: Props) {
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-[12px] bg-plum-50 text-plum px-3.5 py-2.5",
        className
      )}
    >
      <Package
        className="h-3.5 w-3.5 mt-0.5 shrink-0"
        strokeWidth={1.5}
      />
      <div className="text-xs leading-relaxed">
        <p>{FULFILLMENT.cartNote}</p>
        {includeTaxesLine && (
          <p className="mt-1 text-plum/70">{FULFILLMENT.cartTaxes}</p>
        )}
      </div>
    </div>
  );
}
