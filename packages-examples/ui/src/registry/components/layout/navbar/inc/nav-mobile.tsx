"use client";

import type {
  Navbar,
  NavItem,
} from "@adminsys/ui/components/layout/navbar/types";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@adminsys/ui/components/shared/sidebar";
import { Button } from "@adminsys/ui/components/ui/button";
import { cn } from "@adminsys/ui/lib/cn";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavMobileItem({ label = "label", href = "#" }: NavItem) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        className={cn(
          "h-9 px-4 font-medium text-base text-muted-foreground",
          pathname === href ? "bg-primary/10 text-primary" : null
        )}
        onClick={() => setOpenMobile(false)}
      >
        <Link href={href}>
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

interface NavMobileProps extends React.ComponentProps<typeof Sidebar>, Navbar {
  className: string;
}

export function NavMobile({
  label,
  logo,
  logoIcon,
  logoResponsive,
  navItems,
  className,
  ...props
}: NavMobileProps) {
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar {...props} className={className}>
      <SidebarHeader className="flex flex-col gap-3 px-4 py-3">
        <Link
          className="mr-4 rounded-md outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          href="/"
        >
          <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium text-sm outline-none transition-all">
            <div className="flex shrink-0 items-center gap-2">
              {logoIcon && (
                <div className="flex aspect-square items-center justify-center rounded-md bg-sidebar-primary p-1 text-sidebar-primary-foreground">
                  {logoIcon}
                </div>
              )}

              <span className="shrink-0 font-bold text-3xl leading-normal">
                {logo || label}
              </span>
            </div>
          </div>
        </Link>
        <Button
          className="absolute top-2 right-2 size-7 cursor-pointer text-muted-foreground"
          onClick={() => setOpenMobile(false)}
          size="icon"
          variant="ghost"
        >
          <X />
        </Button>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems?.map((item) => (
                <NavMobileItem
                  href={item.href}
                  key={item.href}
                  label={item.label}
                />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
