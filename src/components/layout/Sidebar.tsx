import { NavLink } from "react-router";
import { BrandMark } from "../common";
import { Badge } from "../ui";
import { roleConfig } from "../../lib/navigations";
import { cn } from "../../lib/utils";
import type { NavBadge, NavItem, Role, SidebarInfo } from "../../types/shell";

const badgeVariant = {
  primary: "primary",
  neutral: "neutral",
  warning: "warning",
} as const;

type SidebarLinkProps = {
  item: NavItem;
  badge?: NavBadge;
  onNavigate?: () => void;
};

export function SidebarLink({ item, badge, onNavigate }: SidebarLinkProps) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center justify-between rounded px-gutter-sm py-gutter-sm font-label text-label-lg",
          isActive
            ? "bg-light-secondary-container/50 text-light-primary"
            : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface",
        )
      }
    >
      <span className="flex items-center gap-gutter-sm">
        <Icon className="size-5" aria-hidden="true" />
        <span>{item.label}</span>
      </span>
      {badge && (
        <Badge
          variant={badgeVariant[badge.tone ?? "primary"]}
          className={cn(
            "h-6 min-w-6 justify-center px-gutter-xs py-0 tabular-nums",
            badge.tone === "neutral" && "bg-light-surface-container",
          )}
        >
          {badge.count}
          <span className="sr-only"> items</span>
        </Badge>
      )}
    </NavLink>
  );
}

export type SidebarContentProps = {
  role: Role;
  badges?: Record<string, NavBadge>;
  info?: SidebarInfo;
  /** Called after a link is clicked; the mobile drawer uses it to close itself. */
  onNavigate?: () => void;
};

export function SidebarContent({
  role,
  badges,
  info,
  onNavigate,
}: SidebarContentProps) {
  const config = roleConfig[role];
  const hasFooter = Boolean(info) || config.footerLinks.length > 0;

  return (
    <div className="flex h-full flex-col justify-between gap-gutter-lg p-gutter-md">
      <div className="flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between px-gutter-sm py-gutter-xs">
          <BrandMark />
          <Badge variant="tag">{config.label}</Badge>
        </div>
        <nav
          aria-label={`${config.label} navigation`}
          className="flex flex-col gap-gutter-xs"
        >
          {config.nav.map((item) => (
            <SidebarLink
              key={item.id}
              item={item}
              badge={badges?.[item.id]}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
      </div>

      {hasFooter && (
        <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
          {info && (
            <div className="px-gutter-sm py-gutter-xs">
              <p className="font-label text-label-md text-light-on-surface">
                {info.title}
              </p>
              <p
                className={cn(
                  info.subtitleTone === "success"
                    ? "font-mono text-mono-sm text-success"
                    : "font-body text-body-sm text-light-on-surface-variant",
                )}
              >
                {info.subtitle}
              </p>
            </div>
          )}
          {config.footerLinks.map((item) => (
            <SidebarLink key={item.id} item={item} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Fixed desktop sidebar (hidden below `lg`; the AppShell renders a drawer instead). */
export function Sidebar(props: SidebarContentProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-light-outline-variant bg-light-surface-container-lowest lg:block">
      <SidebarContent {...props} />
    </aside>
  );
}
