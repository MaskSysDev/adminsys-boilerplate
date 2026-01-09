"use client";

import {
  SidebarGroup,
  SidebarMenuButton,
  useSidebar,
} from "@adminsys/ui/components/shared/sidebar";
import { cn } from "@adminsys/ui/lib/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarMenuLinkType {
  label: string;
  href: string;
}

export function SidebarMenuLink({ label, href }: SidebarMenuLinkType) {
  const pathname = usePathname();
  const isActive = pathname === href;
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarGroup className="p-0">
      <SidebarMenuButton
        asChild
        className={cn(
          "h-9 font-medium text-base text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground/80 active:bg-accent/50",
          isActive && "bg-primary/10 text-primary"
        )}
        onClick={() => setOpenMobile(false)}
      >
        <Link href={href}>{label}</Link>
      </SidebarMenuButton>
    </SidebarGroup>
  );
}
