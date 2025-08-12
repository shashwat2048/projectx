"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type DashboardUser = {
  id: string;
  name: string;
  username?: string;
  role: "admin" | "manager" | "staff" | string;
  avatar?: string | null;
};

interface UserCardSmProps extends React.HTMLAttributes<HTMLDivElement> {
  user: DashboardUser;
}

export default function UserCardSm({ user, className, ...props }: UserCardSmProps) {
  const initials = React.useMemo(() => {
    if (!user?.name) return "?";
    const parts = user.name.trim().split(" ");
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
    return (first + last).toUpperCase() || user.name[0]?.toUpperCase() || "?";
  }, [user?.name]);

  return (
    <div
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow",
        "px-4 py-3",
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: Name + Role */}
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate font-medium leading-none">
              {user.name}
              {user.username && (
                <span className="ml-2 text-xs text-muted-foreground">@{user.username}</span>
              )}
            </p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground capitalize truncate">
            {user.role}
          </p>
        </div>

        {/* Right: Avatar */}
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border bg-muted">
          {user.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatar}
              alt={user.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-muted-foreground">
              {initials}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
