"use client";

import { SidebarMenuFolder } from "@adminsys/ui/components/layout/sidebar/inc/part/sidebar-menu-folder";
import { SidebarMenuLink } from "@adminsys/ui/components/layout/sidebar/inc/part/sidebar-menu-link";
import type { SidebarItem } from "@adminsys/ui/components/layout/sidebar/types";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
} from "@adminsys/ui/components/shared/sidebar";

interface SidebarNavMainType {
  navSections: {
    label?: string;
    items?: {
      label: string;
      href: string;
      path: string;
      subItems?: SidebarItem[];
    }[];
  }[];
}

export function SidebarNavMain({ navSections }: SidebarNavMainType) {
  return (
    <>
      {navSections?.map((section) => (
        <SidebarGroup className="gap-1 p-0" key={section.label}>
          {section.label ? (
            <SidebarGroupLabel className="text-muted-foreground/60">
              {section.label}
            </SidebarGroupLabel>
          ) : null}

          <SidebarMenu>
            {section.items?.map((item) => (
              <SidebarMenuItem key={item.label}>
                {item.subItems?.length ? (
                  <SidebarMenuFolder item={item} />
                ) : (
                  <SidebarMenuLink href={item.href} label={item.label} />
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  );
}
