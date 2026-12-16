import {
  Briefcase,
  Building2,
  Bookmark,
  Calendar,
  ChartColumn,
  ClipboardList,
  LayoutDashboard,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  ShieldUser,
  User,
  UserCog,
  Users,
} from "lucide-react";

import type { NavItem, Role } from "../types/shell";

export interface RoleConfig {
  /** Shown in the sidebar role badge. */
  label: string;
  home: string;
  searchPlaceholder: string;
  /** Avatar fallback colours differ per role in the designs. */
  avatarClassName: string;
  nav: NavItem[];
  /** Links in the sidebar footer group (below the divider). */
  footerLinks: NavItem[];
  settingsPath?: string;
}

/**
 * Navigation and per-role chrome, transcribed from the Stitch sidebars.
 * Icons are the closest Lucide match for each Material Symbol in the designs.
 * Counts (badges) are data and come from the shell service, not from here.
 */
export const roleConfig: Record<Role, RoleConfig> = {
  candidate: {
    label: "Candidate",
    home: "/candidate",
    searchPlaceholder: "Search jobs, companies, or applications...",
    avatarClassName:
      "bg-light-secondary-container text-light-on-secondary-container",
    settingsPath: "/candidate/settings",
    nav: [
      {
        id: "dashboard",
        label: "Dashboard",
        to: "/candidate",
        icon: LayoutDashboard,
        end: true,
      },
      { id: "jobs", label: "Find jobs", to: "/candidate/jobs", icon: Search },
      {
        id: "applications",
        label: "Applications",
        to: "/candidate/applications",
        icon: ClipboardList,
      },
      {
        id: "saved",
        label: "Saved roles",
        to: "/candidate/saved",
        icon: Bookmark,
      },
      {
        id: "interviews",
        label: "Interviews",
        to: "/candidate/interviews",
        icon: Calendar,
      },
    ],
    footerLinks: [
      {
        id: "profile",
        label: "Profile & resume",
        to: "/candidate/profile",
        icon: User,
      },
      {
        id: "settings",
        label: "Settings",
        to: "/candidate/settings",
        icon: Settings,
      },
    ],
  },
  employer: {
    label: "Employer",
    home: "/employer",
    searchPlaceholder: "Search candidates, roles, or requisitions...",
    avatarClassName: "bg-light-primary text-light-on-primary",
    settingsPath: "/employer/settings",
    nav: [
      {
        id: "overview",
        label: "Overview",
        to: "/employer",
        icon: LayoutDashboard,
        end: true,
      },
      {
        id: "postings",
        label: "Job postings",
        to: "/employer/jobs",
        icon: Briefcase,
      },
      {
        id: "applicants",
        label: "Applicants",
        to: "/employer/applicants",
        icon: Users,
      },
      {
        id: "interviews",
        label: "Interviews",
        to: "/employer/interviews",
        icon: Calendar,
      },
      {
        id: "analytics",
        label: "Analytics",
        to: "/employer/analytics",
        icon: ChartColumn,
      },
    ],
    footerLinks: [
      {
        id: "settings",
        label: "Team & billing",
        to: "/employer/settings",
        icon: Settings,
      },
    ],
  },
  admin: {
    label: "Admin",
    home: "/admin",
    searchPlaceholder: "Search users, organizations, or audit events...",
    avatarClassName: "bg-light-surface-container-high text-light-on-surface",
    nav: [
      {
        id: "overview",
        label: "System overview",
        to: "/admin",
        icon: ShieldUser,
        end: true,
      },
      {
        id: "organizations",
        label: "Organizations",
        to: "/admin/organizations",
        icon: Building2,
      },
      {
        id: "moderation",
        label: "Job moderation",
        to: "/admin/moderation",
        icon: ShieldCheck,
      },
      {
        id: "users",
        label: "Users & roles",
        to: "/admin/users",
        icon: UserCog,
      },
      {
        id: "audit",
        label: "Audit logs",
        to: "/admin/audit",
        icon: ScrollText,
      },
    ],
    footerLinks: [],
  },
};
