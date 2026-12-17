import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

const widths = {
  /** max-w-4xl: forms (job posting). */
  narrow: "max-w-4xl",
  /** max-w-6xl: detail pages (job details). */
  default: "max-w-6xl",
  /** max-w-7xl: dashboards, tables, boards. */
  wide: "max-w-7xl",
} as const;

type PageContainerProps = {
  width?: keyof typeof widths;
  className?: string;
  children: ReactNode;
};

export default function PageContainer({
  width = "wide",
  className,
  children,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col gap-gutter-lg p-gutter-lg",
        widths[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
