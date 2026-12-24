import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium w-fit whitespace-nowrap shrink-0 gap-1.5 transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-on-primary",
        secondary:
          "border-outline-variant/60 bg-surface-container text-on-surface-variant",
        outline:
          "border-outline-variant/80 text-on-surface-variant bg-surface-container-low/50",
        glow:
          "border-cyan-400/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300",
        emerald:
          "border-emerald-400/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
