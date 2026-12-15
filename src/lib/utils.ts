import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-lg",
        "display-lg-mobile",
        "headline-lg",
        "headline-md",
        "headline-sm",
        "title-md",
        "title-sm",
        "body-lg",
        "body-md",
        "body-sm",
        "label-lg",
        "label-md",
        "label-sm",
        "mono-sm",
      ],
      spacing: [
        "gutter-xs",
        "gutter-sm",
        "gutter-md",
        "gutter-lg",
        "gutter-xl",
        "section",
        "page-margin",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "Maya Lin" -> "ML". Used for avatar fallbacks. */
export function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}
