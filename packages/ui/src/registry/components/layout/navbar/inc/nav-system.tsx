"use client";

import { SidebarTrigger } from "@adminsys/ui/components/shared/sidebar";
import { ToggleTheme } from "@adminsys/ui/components/shared/toggle/toggle-theme";
import { Separator } from "@adminsys/ui/components/ui/separator";
import { cn } from "@adminsys/ui/lib/cn";

export function NavSystem({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-5 items-center gap-1", className)}>
      <ToggleTheme className="flex" />
      <Separator className={cn("flex md:hidden")} orientation="vertical" />
      <SidebarTrigger className="-me-1.5 flex size-8 cursor-pointer text-muted-foreground md:hidden" />
    </div>
  );
}
