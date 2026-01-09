import { TailwindIndicator } from "@adminsys/ui/components/dev/tailwind-indicator";
import {
  Footer01,
  type Footer01Props,
} from "@adminsys/ui/components/layout/footer/footer-01";
import { NavMobile } from "@adminsys/ui/components/layout/navbar/inc/nav-mobile";
import { Navbar01 } from "@adminsys/ui/components/layout/navbar/navbar-01";
import type { Navbar } from "@adminsys/ui/components/layout/navbar/types";
import { SidebarProvider } from "@adminsys/ui/components/shared/sidebar";
import { Toaster } from "@adminsys/ui/components/ui/sonner";
import type { ReactNode } from "react";

export interface SiteLayoutProps {
  navbar?: Navbar;
  footer?: Footer01Props;
  children: ReactNode;
}

export function SiteLayout({
  navbar,
  children,
  footer,
}: Readonly<SiteLayoutProps>) {
  return (
    <SidebarProvider open={false}>
      <NavMobile
        className="md:hidden!"
        label={navbar?.label}
        logo={navbar?.logo}
        logoIcon={navbar?.logoIcon}
        logoResponsive={!navbar?.logoResponsive}
        navItems={navbar?.navItems}
      />

      <div className="flex min-h-screen w-full flex-col">
        {navbar && (
          <header id="header">
            <Navbar01 navbar={navbar} />
          </header>
        )}

        <main className="flex-1">{children}</main>

        {footer && <Footer01 {...footer} />}
      </div>
      <Toaster />
      <TailwindIndicator />
    </SidebarProvider>
  );
}
