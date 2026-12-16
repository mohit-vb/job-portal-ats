import { Inbox } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../lib/utils";

type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
};

export default function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-gutter-md rounded-md border border-border bg-card px-gutter-lg py-gutter-xl text-center",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface-variant">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <div className="flex max-w-md flex-col gap-gutter-xs">
        <p className="font-title text-title-md text-light-on-surface">
          {title}
        </p>
        {description && (
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
