import type { LucideIcon } from "lucide-react";

export type Role = "candidate" | "employer" | "admin";

export interface AppUser {
  id: string;
  name: string;
  /** Job title or platform role shown under the name, e.g. "Product Engineer". */
  title: string;
  role: Role;
  avatarUrl?: string;
}

export interface NavItem {
  /** Stable key, also used to attach badge counts. */
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  /** Match the route exactly (needed for the role's index route). */
  end?: boolean;
}

export interface NavBadge {
  count: number;
  tone?: "primary" | "neutral" | "warning";
}

/** Small info block at the bottom of the sidebar (org + plan, system status, ...). */
export interface SidebarInfo {
  title: string;
  subtitle: string;
  subtitleTone?: "default" | "success";
}

/** Everything the shell needs from the backend, in one object. */
export interface ShellData {
  user: AppUser;
  navBadges: Record<string, NavBadge>;
  sidebarInfo?: SidebarInfo;
  hasUnreadNotifications: boolean;
}
