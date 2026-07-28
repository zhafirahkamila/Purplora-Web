"use client";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";

export type SortKey =
  | "newest"
  | "best-sellers"
  | "price-asc"
  | "price-desc";

const LABELS: Record<SortKey, string> = {
  newest: "Newest",
  "best-sellers": "Best selling",
  "price-asc": "Price · Low to high",
  "price-desc": "Price · High to low",
};

export function SortDropdown({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (v: SortKey) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-plum transition-colors outline-none">
        Sort · {LABELS[value]}
        <ChevronDown className="h-3 w-3" strokeWidth={1.5} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[220px]">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(v) => onChange(v as SortKey)}
        >
          {(Object.keys(LABELS) as SortKey[]).map((k) => (
            <DropdownMenuRadioItem key={k} value={k}>
              {LABELS[k]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
