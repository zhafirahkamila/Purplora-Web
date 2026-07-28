import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap gap-2 font-medium transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-40 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-plum text-white hover:bg-plum-700 hover:-translate-y-[1px] shadow-[0_1px_2px_rgba(46,42,51,0.04)] hover:shadow-[0_8px_24px_rgba(75,53,94,0.18)]",
        secondary:
          "bg-white text-ink border border-line hover:border-plum hover:text-plum hover:-translate-y-[1px]",
        ghost:
          "bg-transparent text-ink hover:bg-plum-50 hover:text-plum",
        outline:
          "bg-transparent text-ink border border-ink hover:bg-ink hover:text-ivory",
        link:
          "bg-transparent text-plum underline-offset-4 hover:underline p-0 h-auto",
        subtle:
          "bg-plum-50 text-plum hover:bg-plum-100",
      },
      size: {
        sm: "h-9 px-4 text-xs tracking-wide uppercase",
        md: "h-11 px-6 text-sm tracking-wide uppercase",
        lg: "h-14 px-9 text-sm tracking-[0.18em] uppercase",
        icon: "h-10 w-10",
      },
      shape: {
        default: "rounded-[14px]",
        pill: "rounded-full",
        square: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      shape: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, shape, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
