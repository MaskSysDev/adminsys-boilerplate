import { NavMain } from "@adminsys/ui/components/layout/navbar/inc/nav-main";
import { NavSystem } from "@adminsys/ui/components/layout/navbar/inc/nav-system";
import { NavLogo } from "@adminsys/ui/components/layout/navbar/inc/part/nav-logo";
import type { Navbar } from "@adminsys/ui/components/layout/navbar/types";
import { Container } from "@adminsys/ui/components/shared/container";

interface Navbar01Props {
  navbar: Navbar;
}

export function Navbar01({ navbar }: Navbar01Props) {
  const shouldApplyFullWidth = !(
    navbar.navItems ||
    navbar.logo ||
    navbar.logoIcon
  );

  return (
    <div className="fixed top-0 z-50 flex h-16 w-full shrink-0 items-center border-border/60 border-b backdrop-blur supports-backdrop-filter:bg-background/90">
      <Container className="flex items-center justify-center" size="2xl">
        <div className="relative flex w-full items-center justify-between gap-2">
          <NavLogo navbar={navbar} />

          {navbar.navItems && (
            <NavMain items={navbar.navItems} position={navbar.position} />
          )}

          <NavSystem
            className={shouldApplyFullWidth ? "w-full justify-end" : undefined}
          />
        </div>
      </Container>
    </div>
  );
}
