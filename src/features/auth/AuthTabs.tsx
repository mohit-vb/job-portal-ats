import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "../../lib/utils";

export type AuthMode = "signin" | "register";

type AuthTabsProps = {
  value: AuthMode;
  onChange: (mode: AuthMode) => void;
  panels: Record<AuthMode, ReactNode>;
};

const tabs: { mode: AuthMode; label: string }[] = [
  { mode: "signin", label: "Sign in" },
  { mode: "register", label: "Create account" },
];

export function AuthTabs({ value, onChange, panels }: AuthTabsProps) {
  const baseId = useId();
  const tabRefs = useRef<Partial<Record<AuthMode, HTMLButtonElement | null>>>(
    {},
  );

  const tabId = (mode: AuthMode) => `${baseId}-tab-${mode}`;
  const panelId = (mode: AuthMode) => `${baseId}-panel-${mode}`;

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const next = tabs[nextIndex];
    if (!next) return;
    onChange(next.mode);
    tabRefs.current[next.mode]?.focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="grid grid-cols-2 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-xs"
      >
        {tabs.map(({ mode, label }, index) => {
          const selected = mode === value;
          return (
            <button
              key={mode}
              ref={(element) => {
                tabRefs.current[mode] = element;
              }}
              id={tabId(mode)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId(mode)}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(mode)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "cursor-pointer rounded px-gutter-md py-gutter-sm font-label text-label-lg focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-light-primary",
                selected
                  ? "border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
                  : "text-light-on-surface-variant hover:text-light-on-surface",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {tabs.map(({ mode }) => (
        <div
          key={mode}
          id={panelId(mode)}
          role="tabpanel"
          aria-labelledby={tabId(mode)}
          hidden={mode !== value}
        >
          {panels[mode]}
        </div>
      ))}
    </>
  );
}
