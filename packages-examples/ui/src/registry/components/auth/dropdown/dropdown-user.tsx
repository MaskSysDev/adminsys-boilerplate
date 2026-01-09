"use client";

import type { NavItem } from "@adminsys/ui/components/layout/navbar/types";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@adminsys/ui/components/ui/avatar";
import { Button } from "@adminsys/ui/components/ui/button";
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
import { LogOut, User2Icon } from "lucide-react";
import Link from "next/link";

export interface DropdownUserProps {
  user: User;
  items?: NavItem[];
}

export function DropdownUser({ user, items }: DropdownUserProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="cursor-pointer rounded-full"
          size="icon"
          variant="secondary"
        >
          <Avatar className="h-8 w-8 rounded-full">
            {user.image && (
              <AvatarImage
                alt={user.name}
                className="object-cover object-center"
                src={user.image}
              />
            )}
            <AvatarFallback className="rounded-full">
              <User2Icon className="text-muted-foreground" />
            </AvatarFallback>
          </Avatar>
          <span className="sr-only">User Menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <Avatar className="h-8 w-8 rounded-lg">
              {user.image && <AvatarImage alt={user.name} src={user.image} />}
              <AvatarFallback className="rounded-lg">
                <User2Icon className="text-muted-foreground" />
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
  );
}
