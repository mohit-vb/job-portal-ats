import type { Role, ShellData } from "../types/shell";

/** Mock shell data, taken from the Stitch designs. */
export const mockShellData: Record<Role, ShellData> = {
  candidate: {
    user: {
      id: "usr_cand_001",
      name: "Maya Lin",
      title: "Product Engineer",
      role: "candidate",
    },
    navBadges: {
      applications: { count: 6, tone: "primary" },
      saved: { count: 4, tone: "neutral" },
    },
    hasUnreadNotifications: true,
  },
  employer: {
    user: {
      id: "usr_emp_001",
      name: "David Chen",
      title: "Hiring Lead",
      role: "employer",
    },
    navBadges: {
      postings: { count: 8, tone: "primary" },
      applicants: { count: 142, tone: "neutral" },
    },
    sidebarInfo: {
      title: "Northstar Systems",
      subtitle: "Growth Plan · 8/15 seats",
    },
    hasUnreadNotifications: true,
  },
  admin: {
    user: {
      id: "usr_adm_001",
      name: "Priya Nair",
      title: "Super Admin",
      role: "admin",
    },
    navBadges: {
      organizations: { count: 18, tone: "primary" },
      moderation: { count: 7, tone: "warning" },
    },
    sidebarInfo: {
      title: "Supabase Prod",
      subtitle: "99.98% uptime",
      subtitleTone: "success",
    },
    hasUnreadNotifications: true,
  },
};
