import { SidebarMenuLink } from "@adminsys/ui/components/layout/sidebar/inc/part/sidebar-menu-link";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
} from "@adminsys/ui/components/shared/sidebar";
import type * as React from "react";

export function SidebarNavSecondary({
  items,
  ...props
}: {
  items: {
    label: string;
    href: string;
  }[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuLink href={item.href} label={item.label} />
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
