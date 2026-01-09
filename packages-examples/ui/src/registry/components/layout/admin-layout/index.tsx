import { TailwindIndicator } from "@adminsys/ui/components/dev/tailwind-indicator";
import { AdminNavbar } from "@adminsys/ui/components/layout/navbar/admin-navbar";
import { AdminSidebar } from "@adminsys/ui/components/layout/sidebar/admin-sidebar";
import type { SidebarProps } from "@adminsys/ui/components/layout/sidebar/types";
import {
  SidebarInset,
  SidebarProvider,
} from "@adminsys/ui/components/shared/sidebar";
import { Toaster } from "@adminsys/ui/components/ui/sonner";
import type { User } from "@adminsys/ui/types/user";
import type { ReactNode } from "react";

export interface AdminLayoutProps {
  sidebar?: SidebarProps;
  user: User;
  children: ReactNode;
}

export function AdminLayout({
  user,
  sidebar,
  children,
}: Readonly<AdminLayoutProps>) {
  return (
    <SidebarProvider>
      {sidebar && <AdminSidebar {...sidebar} user={user} />}
      <SidebarInset>
        <div className="flex min-h-screen w-full flex-col">
          <header id="header">
            <AdminNavbar user={user} />
          </header>

          <main className="flex-1">{children}</main>
        </div>
        <Toaster />
        <TailwindIndicator />
      </SidebarInset>
    </SidebarProvider>
  );
}
