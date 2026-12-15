import * as React from "react";
import { cn } from "../../lib/utils";

export default function Input({
  className,
  type = "text",
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "w-full rounded border border-input bg-card px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
