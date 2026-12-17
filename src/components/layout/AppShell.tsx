import { useState, type ReactNode } from "react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "../ui/Sheet";

import { roleConfig } from "../../lib/navigations";
import type { AppUser, NavBadge, Role, SidebarInfo } from "../../types/shell";

import { Sidebar, SidebarContent } from "./Sidebar";
import Topbar from "./Topbar";

export type AppShellProps = {
  role: Role;
  /** `null` while loading or when the session failed. */
  user: AppUser | null;
  isLoading?: boolean;
  navBadges?: Record<string, NavBadge>;
  sidebarInfo?: SidebarInfo;
  hasUnreadNotifications?: boolean;
  onSignOut?: () => void;
  /** Page content. Pages wrap themselves in <PageContainer>. */
  children: ReactNode;
};

export default function AppShell({
  role,
  user,
  isLoading = false,
  navBadges,
  sidebarInfo,
  hasUnreadNotifications,
  onSignOut,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const config = roleConfig[role];
  return (
    <div className="flex min-h-screen bg-light-surface">
      <a
        href="#main-content"
        className="sr-only z-50 rounded bg-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-primary focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md"
      >
        Skip to content
      </a>

      <Sidebar role={role} badges={navBadges} info={sidebarInfo} />

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent
          side="left"
          className="w-60 lg:hidden"
          overlayClassName="lg:hidden"
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Main navigation for your workspace
          </SheetDescription>
          <SidebarContent
            role={role}
            badges={navBadges}
            info={sidebarInfo}
            onNavigate={() => setDrawerOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          searchPlaceholder={config.searchPlaceholder}
          user={user}
          isLoading={isLoading}
          avatarClassName={config.avatarClassName}
          hasUnreadNotifications={hasUnreadNotifications}
          settingsPath={config.settingsPath}
          onOpenNavigation={() => setDrawerOpen(true)}
          onSignOut={onSignOut}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
