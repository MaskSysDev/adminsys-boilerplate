"use client";

import { SidebarSubmenuLink } from "@adminsys/ui/components/layout/sidebar/inc/part/sidebar-submenu-link";
import type { SidebarItem } from "@adminsys/ui/components/layout/sidebar/types";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
} from "@adminsys/ui/components/shared/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@adminsys/ui/components/ui/collapsible";
import { cn } from "@adminsys/ui/lib/cn";
import { ChevronLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface SidebarMenuFolderType {
  item: {
    label: string;
    href: string;
    path: string;
    subItems?: SidebarItem[];
  };
}

export function SidebarMenuFolder({ item }: SidebarMenuFolderType) {
  const pathname = usePathname();
  const isActive = pathname.includes(item.path);
  const [isOpen, setIsOpen] = useState(isActive);

  useEffect(() => {
    if (isActive) {
      setIsOpen(true);
    }
  }, [isActive]);

  return (
    <Collapsible
      className="group/collapsible"
      onOpenChange={setIsOpen}
      open={isOpen}
      title={item.label}
    >
      <SidebarGroup
        className={cn("p-0", isOpen && "rounded-md bg-transparent")}
      >
        <SidebarGroupLabel
          asChild
          className={cn(
            "group/label mb-0.5 h-9 cursor-pointer text-base text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-accent-foreground/80",
            { "": isOpen }
          )}
        >
          <CollapsibleTrigger>
            {item.label}
            <ChevronLeft className="ml-auto transition-transform group-data-[state=open]/collapsible:-rotate-90" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent className="rounded-b-md">
          <SidebarMenuSub className="mx-[9px] gap-1">
            {item.subItems?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.label}>
                <SidebarSubmenuLink href={subItem.href} label={subItem.label} />
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}
