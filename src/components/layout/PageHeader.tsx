import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type PageHeaderProps = {
  title: string;
  description?: ReactNode;
  /** Buttons or links aligned to the right on wider screens. */
  actions?: ReactNode;
  className?: string;
};

export default function PageHeader({
  title,
  description,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-gutter-md sm:flex-row sm:items-center",
        className,
      )}
    >
      <div>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          {title}
        </h1>
        {description && (
          <p className="font-body text-body-md text-light-on-surface-variant">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {actions}
        </div>
      )}
    </div>
  );
}
