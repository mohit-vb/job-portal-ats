import { useId, useState, type ComponentProps, type ReactNode } from "react";
import { Eye, EyeOff, type LucideIcon } from "lucide-react";

import { Input } from "../../components/ui";
import { cn } from "../../lib/utils";

type AuthFieldProps = Omit<ComponentProps<"input">, "className"> & {
  label: string;
  error?: string;
  icon?: LucideIcon;
  labelAside?: ReactNode;
  trailing?: ReactNode;
};

/**
 * Label + input + inline error, wired together for accessibility
 * (`htmlFor`, `aria-invalid`, `aria-describedby`). Wraps the shared <Input />.
 */
export function AuthField({
  label,
  error,
  icon: Icon,
  labelAside,
  trailing,
  id,
  ...inputProps
}: AuthFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-gutter-xs">
      <div className="flex items-center justify-between">
        <label
          htmlFor={inputId}
          className="font-label text-label-md text-light-on-surface"
        >
          {label}
        </label>
        {labelAside}
      </div>

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3 size-4.5 text-light-on-surface-variant"
            aria-hidden="true"
          />
        )}
        <Input
          {...inputProps}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            Icon && "pl-9",
            trailing && "pr-10",
            error &&
              "border-destructive focus:border-destructive focus:ring-destructive",
          )}
        />
        {trailing}
      </div>

      {error && (
        <p id={errorId} className="font-body text-body-sm text-light-error">
          {error}
        </p>
      )}
    </div>
  );
}

type PasswordFieldProps = Omit<AuthFieldProps, "type" | "trailing">;

/** AuthField with a show / hide toggle. Visibility is local UI state. */
export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const ToggleIcon = visible ? EyeOff : Eye;

  return (
    <AuthField
      {...props}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 cursor-pointer rounded text-light-on-surface-variant hover:text-light-on-surface focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <ToggleIcon className="size-4.5" aria-hidden="true" />
        </button>
      }
    />
  );
}
