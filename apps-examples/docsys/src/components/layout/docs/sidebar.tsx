/** biome-ignore-all lint/performance/noNamespaceImport: Avoid namespace imports, it can prevent efficient tree shaking and increase bundle size. */
/** biome-ignore-all lint/style/noNonNullAssertion: Forbidden non-null assertion. */
/** biome-ignore-all lint/performance/noBarrelFile: Avoid barrel files, they slow down performance, and cause large module graphs with modules that go unused. */
"use client";

import { buttonVariants } from "@adminsys/ui/components/ui/button";
import { cn } from "@adminsys/ui/lib/cn";
import { cva } from "class-variance-authority";
import { Sidebar as SidebarIcon } from "lucide-react";
import { type ComponentProps, useRef } from "react";

import { SearchToggle } from "@/components/layout/search-toggle";
import * as Base from "@/components/layout/sidebar/base";
import { createLinkItemRenderer } from "@/components/layout/sidebar/link-item";
import { createPageTreeRenderer } from "@/components/layout/sidebar/page-tree";

import { mergeRefs } from "@/lib/merge-refs";

const itemVariants = cva(
  "wrap-anywhere relative flex h-9 flex-row items-center gap-2 rounded-lg p-2 text-start font-medium text-base text-muted-foreground transition-colors [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        link: "transition-colors hover:text-accent-foreground/80 hover:transition-none data-[active=true]:text-primary data-[active=true]:hover:transition-colors",
        button:
          "transition-colors hover:bg-accent/50 hover:text-accent-foreground/80 hover:transition-none",
      },
      highlight: {
        true: "data-[active=true]:before:absolute data-[active=true]:before:inset-y-2.5 data-[active=true]:before:start-1.5 data-[active=true]:before:w-px data-[active=true]:before:bg-primary data-[active=true]:before:content-['']",
      },
    },
  }
);

function getItemOffset(depth: number) {
  return `calc(${2 + 3 * depth} * var(--spacing))`;
}

export {
  SidebarCollapseTrigger,
  SidebarFolder,
  SidebarProvider as Sidebar,
  SidebarTrigger,
  SidebarViewport,
} from "@/components/layout/sidebar/base";

export function SidebarContent({
  ref: refProp,
  className,
  children,
  ...props
}: ComponentProps<"aside">) {
  const ref = useRef<HTMLElement>(null);

  return (
    <Base.SidebarContent>
      {({ collapsed, hovered, ref: asideRef, ...rest }) => (
        <>
          <div
            className="pointer-events-none sticky top-(--fd-docs-row-1) z-20 h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] [grid-area:sidebar] *:pointer-events-auto max-md:hidden md:layout:[--fd-sidebar-width:288px]"
            data-sidebar-placeholder=""
          >
            {collapsed && (
              <div className="absolute inset-y-0 start-0 w-4" {...rest} />
            )}
            <aside
              className={cn(
                "absolute inset-y-0 start-0 flex flex-col items-end border-none bg-card text-sm duration-250 *:w-(--fd-sidebar-width)",
                collapsed && [
                  "inset-y-2 w-(--fd-sidebar-width) rounded-xl border transition-transform",
                  hovered
                    ? "translate-x-2 shadow-lg rtl:-translate-x-2"
                    : "-translate-x-(--fd-sidebar-width) rtl:translate-x-full",
                ],
                ref.current &&
                  (ref.current.getAttribute("data-collapsed") === "true") !==
                    collapsed &&
                  "transition-[width,inset-block,translate,background-color]",
                className
              )}
              data-collapsed={collapsed}
              data-hovered={collapsed && hovered}
              id="nd-sidebar"
              ref={mergeRefs(ref, refProp, asideRef)}
              {...props}
              {...rest}
            >
              {children}
            </aside>
          </div>
          <div
            className={cn(
              "fixed start-4 top-[calc(--spacing(4)+var(--fd-docs-row-3))] z-10 flex rounded-xl border bg-muted p-0.5 text-muted-foreground shadow-lg transition-opacity",
              (!collapsed || hovered) && "pointer-events-none opacity-0"
            )}
            data-sidebar-panel=""
          >
            <Base.SidebarCollapseTrigger
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  size: "icon-sm",
                  className: "rounded-lg",
                })
              )}
            >
              <SidebarIcon />
            </Base.SidebarCollapseTrigger>
            <SearchToggle className="rounded-lg" hideIfDisabled />
          </div>
        </>
      )}
    </Base.SidebarContent>
  );
}

export function SidebarDrawer({
  children,
  className,
  ...props
}: ComponentProps<typeof Base.SidebarDrawerContent>) {
  return (
    <>
      <Base.SidebarDrawerOverlay className="fixed inset-0 z-40 backdrop-blur-xs data-[state=closed]:animate-fd-fade-out data-[state=open]:animate-fd-fade-in" />
      <Base.SidebarDrawerContent
        className={cn(
          "fixed inset-y-0 end-0 z-40 flex w-[85%] max-w-[380px] flex-col border-none bg-card text-[0.9375rem] shadow-lg data-[state=closed]:animate-fd-sidebar-out data-[state=open]:animate-fd-sidebar-in",
          className
        )}
        {...props}
      >
        {children}
      </Base.SidebarDrawerContent>
    </>
  );
}

export function SidebarSeparator({
  className,
  style,
  children,
  ...props
}: ComponentProps<"p">) {
  const depth = Base.useFolderDepth();

  return (
    <Base.SidebarSeparator
      className={cn("[&_svg]:size-4 [&_svg]:shrink-0", className)}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </Base.SidebarSeparator>
  );
}

export function SidebarItem({
  className,
  style,
  children,
  ...props
}: ComponentProps<typeof Base.SidebarItem>) {
  const depth = Base.useFolderDepth();

  return (
    <Base.SidebarItem
      className={cn(
        itemVariants({ variant: "link", highlight: depth >= 1 }),
        className
      )}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </Base.SidebarItem>
  );
}

export function SidebarFolderTrigger({
  className,
  style,
  ...props
}: ComponentProps<typeof Base.SidebarFolderTrigger>) {
  const { depth, collapsible } = Base.useFolder()!;

  return (
    <Base.SidebarFolderTrigger
      className={cn(
        itemVariants({ variant: collapsible ? "button" : null }),
        "w-full",
        className
      )}
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    >
      {props.children}
    </Base.SidebarFolderTrigger>
  );
}

export function SidebarFolderLink({
  className,
  style,
  ...props
}: ComponentProps<typeof Base.SidebarFolderLink>) {
  const depth = Base.useFolderDepth();

  return (
    <Base.SidebarFolderLink
      className={cn(
        itemVariants({
          variant: "link",
          highlight: depth > 1,
        }),
        "w-full",
        className
      )}
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    >
      {props.children}
    </Base.SidebarFolderLink>
  );
}

export function SidebarFolderContent({
  className,
  children,
  ...props
}: ComponentProps<typeof Base.SidebarFolderContent>) {
  const depth = Base.useFolderDepth();

  return (
    <Base.SidebarFolderContent
      className={cn(
        "relative",
        depth === 1 &&
          "mt-1 flex flex-col gap-1 pl-1 before:absolute before:inset-y-1 before:start-2.5 before:w-px before:bg-border before:content-['']",
        className
      )}
      {...props}
    >
      {children}
    </Base.SidebarFolderContent>
  );
}

export const SidebarPageTree = createPageTreeRenderer({
  SidebarFolder: Base.SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
  SidebarSeparator,
});

export const SidebarLinkItem = createLinkItemRenderer({
  SidebarFolder: Base.SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
});
