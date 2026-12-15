import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center whitespace-nowrap rounded-full px-gutter-sm py-gutter-xs font-label text-label-md",
  {
    variants: {
      variant: {
        success: "bg-success-container text-on-success-container",
        warning: "bg-warning-container text-on-warning-container",
        info: "bg-info-container text-on-info-container",
        error: "bg-light-error-container text-light-on-error-container",
        neutral:
          "bg-light-surface-container-high text-light-on-surface-variant",
        primary:
          "bg-light-secondary-container text-light-on-secondary-container",
        tag: "rounded py-0.5 bg-light-surface-container-low text-light-on-surface-variant",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export default function Badge({ variant, className, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
