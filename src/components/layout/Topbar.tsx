import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
} from "lucide-react";

import { Link } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/Avatar";
import { Button, Input, Separator, Skeleton } from "../ui";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "../ui/DropdownMenu";

import { cn, getInitials } from "../../lib/utils";
import type { AppUser } from "../../types/shell";

type TopbarProps = {
  searchPlaceholder: string;
  /** `null` while loading or if the session could not be resolved. */
  user: AppUser | null;
  isLoading?: boolean;
  avatarClassName?: string;
  hasUnreadNotifications?: boolean;
  settingsPath?: string;
  onOpenNavigation: () => void;
  onSignOut?: () => void;
};

export default function Topbar({
  searchPlaceholder,
  user,
  isLoading = false,
  avatarClassName,
  hasUnreadNotifications = false,
  settingsPath,
  onOpenNavigation,
  onSignOut,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface-container-lowest px-gutter-lg">
      <div className="flex max-w-xl flex-1 items-center gap-gutter-md">
        <Button
          variant="outline"
          size="icon"
          className="text-light-on-surface-variant hover:text-light-on-surface lg:hidden [&_svg]:size-5"
          aria-label="Open navigation"
          onClick={onOpenNavigation}
        >
          <Menu aria-hidden="true" />
        </Button>
        <div className="relative flex w-full items-center">
          <Search
            className="pointer-events-none absolute left-3 size-4.5 text-light-on-surface-variant"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder={searchPlaceholder}
            aria-label="Global search"
            className="bg-light-surface-container-low py-1.5 pl-9 pr-gutter-md focus:bg-light-surface-container-lowest"
          />
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm">
        <Button
          variant="outline"
          size="icon"
          className="relative text-light-on-surface-variant hover:text-light-on-surface [&_svg]:size-5"
          aria-label={
            hasUnreadNotifications ? "Notifications (unread)" : "Notifications"
          }
        >
          <Bell aria-hidden="true" />
          {hasUnreadNotifications && (
            <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-light-primary" />
          )}
        </Button>

        <Separator
          orientation="vertical"
          className="mx-gutter-xs h-6 bg-light-outline-variant"
        />

        {isLoading || !user ? (
          <UserMenuSkeleton showFallback={!isLoading} />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label={`Account menu for ${user.name}`}
                className="flex cursor-pointer items-center gap-gutter-sm rounded px-gutter-sm py-1 hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <Avatar>
                  {user.avatarUrl && (
                    <AvatarImage src={user.avatarUrl} alt="" />
                  )}
                  <AvatarFallback
                    className={cn("font-label text-label-md", avatarClassName)}
                  >
                    {getInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden flex-col items-start text-left sm:flex">
                  <span className="font-label text-label-md text-light-on-surface">
                    {user.name}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {user.title}
                  </span>
                </div>
                <ChevronDown
                  className="hidden size-4.5 text-light-on-surface-variant sm:inline-block"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                <p className="font-label text-label-md text-light-on-surface">
                  {user.name}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {user.title}
                </p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {settingsPath && (
                <DropdownMenuItem asChild>
                  <Link to={settingsPath}>
                    <Settings aria-hidden="true" />
                    Settings
                  </Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onSelect={onSignOut}>
                <LogOut aria-hidden="true" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}

function UserMenuSkeleton({ showFallback }: { showFallback: boolean }) {
  if (showFallback) {
    // Session failed to resolve: neutral avatar, no name.
    return (
      <Avatar>
        <AvatarFallback className="bg-light-surface-container-high text-light-on-surface-variant">
          ?
        </AvatarFallback>
      </Avatar>
    );
  }
  return (
    <div
      className="flex items-center gap-gutter-sm px-gutter-sm py-1"
      role="status"
      aria-label="Loading account"
    >
      <Skeleton className="size-8 rounded-full" />
      <div className="hidden flex-col gap-1 sm:flex">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
