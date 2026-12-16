import { Layers } from "lucide-react";
import { cn } from "../../lib/utils";
type BrandMarkProps = {
  label?: string;
  className?: string;
};

export default function BrandMark({
  label = "Kestrel",
  className,
}: BrandMarkProps) {
  return (
    <div className={cn("flex items-center gap-gutter-sm", className)}>
      <div className="flex size-8 items-center justify-center rounded bg-light-primary text-light-on-primary">
        <Layers className="size-5" aria-hidden="true" />
      </div>
      <span className="font-headline text-headline-sm text-light-on-surface">
        {label}
      </span>
    </div>
  );
}
