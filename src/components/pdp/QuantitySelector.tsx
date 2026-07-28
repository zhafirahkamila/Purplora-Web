"use client";
import { Minus, Plus } from "lucide-react";

type Props = {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  min?: number;
};

export function QuantitySelector({ value, onChange, max = 99, min = 1 }: Props) {
  return (
    <div className="inline-flex items-center border border-line rounded-full h-12">
      <button
        type="button"
        aria-label="Decrease"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="h-12 w-12 flex items-center justify-center text-ink-muted hover:text-plum disabled:opacity-30"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className="w-10 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Increase"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="h-12 w-12 flex items-center justify-center text-ink-muted hover:text-plum disabled:opacity-30"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
