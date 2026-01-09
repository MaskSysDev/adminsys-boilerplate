import { HomeLayout } from "fumadocs-ui/layouts/home";
import { RootProvider } from "fumadocs-ui/provider/next";

import { baseOptions } from "@/config/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col">
      <RootProvider>
        <HomeLayout {...baseOptions()}>{children}</HomeLayout>
      </RootProvider>
    </div>
  );
}
