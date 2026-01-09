import { RootProvider } from "fumadocs-ui/provider/next";

import { DocsLayout } from "@/components/layout/docs";

import { baseOptions } from "@/config/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="flex min-h-screen flex-col">
      <RootProvider>
        <DocsLayout tree={source.getPageTree()} {...baseOptions()}>
          {children}
        </DocsLayout>
      </RootProvider>
    </div>
  );
}
