"use client";

import type { SidebarItem } from "@adminsys/ui/components/layout/sidebar/types";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@adminsys/ui/components/shared/sidebar";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@adminsys/ui/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@adminsys/ui/components/ui/dropdown-menu";
import type { User } from "@adminsys/ui/types/user";
import { ChevronsUpDown, LogOut, User2Icon } from "lucide-react";
import Link from "next/link";

interface SidebarNavUserType {
  user: User;
  items?: SidebarItem[];
}

export function SidebarNavUser({ user, items }: SidebarNavUserType) {
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              className="cursor-pointer text-muted-foreground transition-colors hover:bg-sidebar-accent/40 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              size="lg"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                {user.image && <AvatarImage alt={user.name} src={user.image} />}
                <AvatarFallback className="rounded-lg">
                  <User2Icon />
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tights">
                <span className="line-clamp-1 truncate font-medium">
                  {user.name}
                </span>
                <span className="line-clamp-1 truncate text-xs">
                  {user.email}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  {user.image && (
                    <AvatarImage alt={user.name} src={user.image} />
                  )}
                  <AvatarFallback className="rounded-lg">
                    <User2Icon />
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="line-clamp-1 truncate font-medium">
                    {user.name}
                  </span>
                  <span className="line-clamp-1 truncate text-muted-foreground text-xs">
                    {user.email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {items?.map((item) => (
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer transition-colors"
                  key={item.href}
                >
                  <Link href={item.href}>{item.label}</Link>
                </DropdownMenuItem>
              ))}

              {user.role === "admin" && (
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer transition-colors"
                >
                  <Link href={"/admin/dashboard"}>Dashboard</Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer transition-colors">
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
