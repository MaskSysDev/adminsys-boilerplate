import { DropdownUser } from "@adminsys/ui/components/auth/dropdown/dropdown-user";
import { Container } from "@adminsys/ui/components/shared/container";
import { SidebarTrigger } from "@adminsys/ui/components/shared/sidebar";
import { ToggleTheme } from "@adminsys/ui/components/shared/toggle/toggle-theme";
import type { User } from "@adminsys/ui/types/user";

interface AdminNavbarProps {
  user?: User;
}

export function AdminNavbar({ user }: AdminNavbarProps) {
  return (
    <nav className="sticky top-0 flex h-16 w-full shrink-0 items-center gap-2 border-b bg-background">
      <Container className="flex items-center gap-2" size="2xl">
        <SidebarTrigger className="-ml-1.5 size-8 cursor-pointer text-muted-foreground" />

        <div className="ml-auto flex w-auto items-center gap-2">
          <ToggleTheme />
          {user && (
            <DropdownUser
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
          )}
        </div>
      </Container>
    </nav>
  );
}
