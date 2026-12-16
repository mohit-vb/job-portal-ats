import { RotateCw, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../ui";

type ErrorStateProps = {
  title?: string;
  description?: string;
  className?: string;
  onRetry?: () => void;
};

export default function ErrorState({
  title = "Something went wrong",
  description = "We could not load this content. Check your connection and try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-gutter-md rounded-md border border-border bg-card px-gutter-lg py-gutter-xl text-center",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-light-error-container text-light-on-error-container">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </div>
      <div className="flex max-w-md flex-col gap-gutter-xs">
        <p className="font-title text-title-md text-light-on-surface">
          {title}
        </p>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {description}
        </p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          <RotateCw aria-hidden="true" />
          Try again
        </Button>
      )}
    </div>
  );
}
