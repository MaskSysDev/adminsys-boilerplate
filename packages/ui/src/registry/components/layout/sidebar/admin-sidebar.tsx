"use client";

import { SidebarNavMain } from "@adminsys/ui/components/layout/sidebar/inc/sidebar-nav-main";
import { SidebarNavSecondary } from "@adminsys/ui/components/layout/sidebar/inc/sidebar-nav-secondary";
import { SidebarNavUser } from "@adminsys/ui/components/layout/sidebar/inc/sidebar-nav-user";
import type { SidebarProps } from "@adminsys/ui/components/layout/sidebar/types";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar,
} from "@adminsys/ui/components/shared/sidebar";
import { ScrollArea } from "@adminsys/ui/components/ui/scroll-area";
import type { User } from "@adminsys/ui/types/user";
import { X } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

import { Button } from "../../ui/button";

type SidebarComponentProps = ComponentProps<typeof Sidebar>;

type CombinedProps = SidebarProps & SidebarComponentProps;

interface AdminSidebarProps extends CombinedProps {
  user: User;
}

export function AdminSidebar({
  label,
  logo,
  logoIcon,
  navSections,
  navSecondary,
  user,
  ...props
}: AdminSidebarProps) {
  const { setOpenMobile } = useSidebar();

  return (
    <Sidebar {...props} className="border-none">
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
          className="absolute top-2 right-2 flex size-7 cursor-pointer text-muted-foreground md:hidden"
          onClick={() => setOpenMobile(false)}
          size="icon"
          variant="ghost"
        >
          <X />
        </Button>
      </SidebarHeader>
      <SidebarContent className="overflow-hidden">
        <ScrollArea className="h-2/3 p-4">
          {navSections && <SidebarNavMain navSections={navSections} />}
        </ScrollArea>
        {navSecondary && (
          <SidebarNavSecondary className="mt-auto" items={navSecondary} />
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarNavUser
          items={[
            {
              label: "Profile",
              href: "/settings/profile",
            },
            {
              label: "Account",
              href: "/settings/account",
            },
          ]}
          user={user}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
