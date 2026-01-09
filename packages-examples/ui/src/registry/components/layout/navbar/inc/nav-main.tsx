"use client";

import { NavItemLink } from "@adminsys/ui/components/layout/navbar/inc/part/nav-item-link";
import type { NavItem } from "@adminsys/ui/components/layout/navbar/types";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@adminsys/ui/components/ui/navigation-menu";
import { cn } from "@adminsys/ui/lib/cn";

interface NavMainProps {
  position?: string;
  items: NavItem[];
  className?: string;
}

export function NavMain({ position, items, className }: NavMainProps) {
  if (items.length === null) {
    return null;
  }

  return (
    <div
      className={cn(
        "hidden w-full items-center justify-start md:flex",
        {
          "justify-start": position === "start" || position === "left",
          "justify-center": position === "center",
          "justify-end": position === "end" || position === "right",
        },
        className
      )}
    >
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          {items.map((item) => (
            <NavItemLink href={item.href} key={item.href} label={item.label} />
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
