import * as React from "react";
import { cn } from "../../lib/utils";

export default function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded bg-light-surface-container-high",
        className,
      )}
      {...props}
    />
  );
}
