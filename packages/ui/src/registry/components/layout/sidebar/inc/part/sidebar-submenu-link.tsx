"use client";

import {
  SidebarMenuSubButton,
  useSidebar,
} from "@adminsys/ui/components/shared/sidebar";
import { cn } from "@adminsys/ui/lib/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarSubmenuLinkType {
  label: string;
  href: string;
}

export function SidebarSubmenuLink({ label, href }: SidebarSubmenuLinkType) {
  const pathname = usePathname();
  const isActive = pathname === href;
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuSubButton
      asChild
      className={cn(
        "h-9 px-1 font-medium text-base text-muted-foreground transition-colors hover:bg-transparent hover:text-accent-foreground/80 active:bg-transparent",
        isActive && "text-primary"
      )}
      onClick={() => setOpenMobile(false)}
    >
      <Link href={href}>{label}</Link>
    </SidebarMenuSubButton>
  );
}
