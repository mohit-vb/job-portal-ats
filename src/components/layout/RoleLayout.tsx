import { Outlet, useNavigate } from "react-router";
import { ErrorState } from "../common";
import { useAsync } from "../../hooks/useAsync";
import { getShellData } from "../../services/shell.service";

import type { Role } from "../../types/shell";
import AppShell from "./AppShell";

export default function RoleLayout({ role }: { role: Role }) {
  const navigate = useNavigate();
  const shell = useAsync(() => getShellData(role), [role]);

  if (shell.status === "error") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-light-surface p-gutter-lg">
        <ErrorState
          className="max-w-lg"
          title="We couldn't load your workspace"
          onRetry={shell.reload}
        />
      </div>
    );
  }

  const data = shell.status === "success" ? shell.data : undefined;

  return (
    <AppShell
      role={role}
      user={data?.user ?? null}
      isLoading={shell.status === "loading"}
      navBadges={data?.navBadges}
      sidebarInfo={data?.sidebarInfo}
      hasUnreadNotifications={data?.hasUnreadNotifications}
      onSignOut={() => navigate("/login")}
    >
      <Outlet />
    </AppShell>
  );
}
