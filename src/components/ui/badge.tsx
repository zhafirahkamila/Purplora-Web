import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase",
  {
    variants: {
      variant: {
        default: "bg-plum text-white",
        soft: "bg-plum-50 text-plum",
        outline: "bg-transparent border border-plum text-plum",
        neutral: "bg-white text-ink border border-line",
        limited: "bg-ink text-ivory",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
