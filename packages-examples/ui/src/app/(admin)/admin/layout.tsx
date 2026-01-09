import { AdminLayout } from "@adminsys/ui/components/layout/admin-layout";
import type { SessionData } from "@adminsys/ui/types/session-data";
import { notFound } from "next/navigation";

import { adminSidebar } from "@/config/site-config";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: session }: { data: SessionData } = {
    data: {
      session: {
        expiresAt: new Date(),
        token: "token",
        userAgent: null,
      },
      user: {
        id: "id",
        name: "Admin",
        lastName: "User",
        email: "admin@email.com",
        image: "/assets/images/avatar/avatar.jpg",
        role: "admin",
      },
    },
  };

  const user = session?.user;

  if (!user) {
    notFound();
  }

  return (
    <AdminLayout sidebar={adminSidebar} user={user}>
      {children}
    </AdminLayout>
  );
}
