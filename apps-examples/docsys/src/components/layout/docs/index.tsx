/** biome-ignore-all lint/suspicious/noArrayIndexKey: Avoid using the index of an array as key property in an element. */

import { SidebarHeader } from "@adminsys/ui/components/shared/sidebar";
import { ThemeToggle } from "@adminsys/ui/components/shared/toggle/theme-toggle";
import { buttonVariants } from "@adminsys/ui/components/ui/button";
import { cn } from "@adminsys/ui/lib/cn";
import type * as PageTree from "fumadocs-core/page-tree";
import { TreeContextProvider } from "fumadocs-ui/contexts/tree";
import { Languages, Sidebar as SidebarIcon } from "lucide-react";
import {
  type ComponentProps,
  type HTMLAttributes,
  type ReactNode,
  useMemo,
} from "react";

import {
  LayoutBody,
  LayoutContextProvider,
  LayoutHeader,
  LayoutTabs,
} from "@/components/layout/docs/client";
import {
  Sidebar,
  SidebarCollapseTrigger,
  SidebarContent,
  SidebarDrawer,
  SidebarLinkItem,
  SidebarPageTree,
  SidebarTrigger,
  SidebarViewport,
} from "@/components/layout/docs/sidebar";
import {
  LanguageToggle,
  LanguageToggleText,
} from "@/components/layout/language-toggle";
import { LinkItem } from "@/components/layout/link-item";
import {
  LargeSearchToggle,
  SearchToggle,
} from "@/components/layout/search-toggle";
import {
  type BaseLayoutProps,
  renderTitleNav,
  resolveLinkItems,
} from "@/components/layout/shared";
import type { SidebarPageTreeComponents } from "@/components/layout/sidebar/page-tree";
import {
  type GetSidebarTabsOptions,
  getSidebarTabs,
} from "@/components/layout/sidebar/tabs";
import {
  SidebarTabsDropdown,
  type SidebarTabWithProps,
} from "@/components/layout/sidebar/tabs/dropdown";

export interface DocsLayoutProps extends BaseLayoutProps {
  tree: PageTree.Root;

  sidebar?: SidebarOptions;

  tabMode?: "top" | "auto";

  /**
   * Props for the `div` container
   */
  containerProps?: HTMLAttributes<HTMLDivElement>;
}

interface SidebarOptions
  extends ComponentProps<"aside">,
    Pick<ComponentProps<typeof Sidebar>, "defaultOpenLevel" | "prefetch"> {
  enabled?: boolean;
  component?: ReactNode;
  components?: Partial<SidebarPageTreeComponents>;

  /**
   * Root Toggle options
   */
  tabs?: SidebarTabWithProps[] | GetSidebarTabsOptions | false;

  banner?: ReactNode;
  footer?: ReactNode;

  /**
   * Support collapsing the sidebar on desktop mode
   *
   * @defaultValue true
   */
  collapsible?: boolean;
}

export function DocsLayout({
  nav: { transparentMode, ...nav } = {},
  sidebar: {
    tabs: sidebarTabs,
    enabled: sidebarEnabled = true,
    defaultOpenLevel,
    prefetch,
    ...sidebarProps
  } = {},
  searchToggle = {},
  themeSwitch = {},
  tabMode = "auto",
  i18n = false,
  children,
  tree,
  ...props
}: DocsLayoutProps) {
  const tabs = useMemo(() => {
    if (Array.isArray(sidebarTabs)) {
      return sidebarTabs;
    }
    if (typeof sidebarTabs === "object") {
      return getSidebarTabs(tree, sidebarTabs);
    }
    if (sidebarTabs !== false) {
      return getSidebarTabs(tree);
    }
    return [];
  }, [tree, sidebarTabs]);
  const links = resolveLinkItems(props);

  function sidebar() {
    const {
      footer,
      banner,
      collapsible = true,
      component,
      components,
      ...rest
    } = sidebarProps;
    if (component) {
      return component;
    }

    const iconLinks = links.filter((item) => item.type === "icon");
    const viewport = (
      <SidebarViewport>
        {links
          .filter((v) => v.type !== "icon")
          .map((item, i, list) => (
            <SidebarLinkItem
              className={cn(i === list.length - 1 && "mb-4")}
              item={item}
              key={i}
            />
          ))}
        <SidebarPageTree {...components} />
      </SidebarViewport>
    );

    return (
      <>
        <SidebarContent {...rest}>
          <SidebarHeader className="h-16 gap-3 p-4 pb-4">
            <div className="flex h-full items-center">
              {renderTitleNav(nav, {
                className:
                  "inline-flex text-[0.9375rem] items-center gap-2.5 font-medium me-auto",
              })}
              {nav.children}
              {collapsible && (
                <SidebarCollapseTrigger
                  className={cn(
                    buttonVariants({
                      variant: "ghost",
                      size: "icon-sm",
                      className: "-mr-1.5 mb-auto text-muted-foreground",
                    })
                  )}
                >
                  <SidebarIcon />
                </SidebarCollapseTrigger>
              )}
            </div>
          </SidebarHeader>
          <div className="flex flex-col gap-3 p-4 pb-2">
            {searchToggle.enabled !== false &&
              (searchToggle.components?.lg ?? (
                <LargeSearchToggle hideIfDisabled />
              ))}
            {tabs.length > 0 && tabMode === "auto" && (
              <SidebarTabsDropdown options={tabs} />
            )}
            {banner}
          </div>
          {viewport}
          {(i18n ||
            iconLinks.length > 0 ||
            themeSwitch?.enabled !== false ||
            footer) && (
            <div className="flex flex-col border-t p-4 pt-2 empty:hidden">
              <div className="flex items-center text-muted-foreground empty:hidden">
                {i18n && (
                  <LanguageToggle>
                    <Languages className="size-4.5" />
                  </LanguageToggle>
                )}
                {iconLinks.map((item, i) => (
                  <LinkItem
                    aria-label={item.label}
                    className={cn(
                      buttonVariants({ size: "icon-sm", variant: "ghost" })
                    )}
                    item={item}
                    key={i}
                  >
                    {item.icon}
                  </LinkItem>
                ))}
                {themeSwitch.enabled !== false &&
                  (themeSwitch.component ?? (
                    <ThemeToggle
                      className="ms-auto p-0"
                      mode={themeSwitch.mode}
                    />
                  ))}
              </div>
              {footer}
            </div>
          )}
        </SidebarContent>
        <SidebarDrawer>
          <div className="flex flex-col gap-3 p-4 pb-2">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <div className="flex flex-1">
                {iconLinks.map((item, i) => (
                  <LinkItem
                    aria-label={item.label}
                    className={cn(
                      buttonVariants({
                        size: "icon-sm",
                        variant: "ghost",
                        className: "p-2",
                      })
                    )}
                    item={item}
                    key={i}
                  >
                    {item.icon}
                  </LinkItem>
                ))}
              </div>
              {i18n && (
                <LanguageToggle>
                  <Languages className="size-4.5" />
                  <LanguageToggleText />
                </LanguageToggle>
              )}
              {themeSwitch.enabled !== false &&
                (themeSwitch.component ?? (
                  <ThemeToggle className="p-0" mode={themeSwitch.mode} />
                ))}
              <SidebarTrigger
                className={cn(
                  buttonVariants({
                    variant: "ghost",
                    size: "icon-sm",
                    className: "-mr-1.5 p-2 text-muted-foreground",
                  })
                )}
              >
                <SidebarIcon />
              </SidebarTrigger>
            </div>
            {tabs.length > 0 && <SidebarTabsDropdown options={tabs} />}
            {banner}
          </div>
          {viewport}
          <div className="flex flex-col border-t p-4 pt-2 empty:hidden">
            {footer}
          </div>
        </SidebarDrawer>
      </>
    );
  }

  return (
    <TreeContextProvider tree={tree}>
      <LayoutContextProvider navTransparentMode={transparentMode}>
        <Sidebar defaultOpenLevel={defaultOpenLevel} prefetch={prefetch}>
          <LayoutBody {...props.containerProps}>
            {nav.enabled !== false &&
              (nav.component ?? (
                <LayoutHeader
                  className="sticky top-(--fd-docs-row-1) z-30 flex h-16 items-center border-b ps-4 pe-2.5 backdrop-blur-sm transition-colors [grid-area:header] data-[transparent=false]:bg-background/80 md:hidden max-md:layout:[--fd-header-height:--spacing(14)]"
                  id="nd-subnav"
                >
                  {renderTitleNav(nav, {
                    className: "inline-flex items-center gap-2.5 font-semibold",
                  })}
                  <div className="flex-1">{nav.children}</div>
                  {searchToggle.enabled !== false &&
                    (searchToggle.components?.sm ?? (
                      <SearchToggle
                        className="p-2 text-muted-foreground"
                        hideIfDisabled
                      />
                    ))}
                  {sidebarEnabled && (
                    <SidebarTrigger
                      className={cn(
                        buttonVariants({
                          variant: "ghost",
                          size: "icon-sm",
                          className: "p-2 text-muted-foreground",
                        })
                      )}
                    >
                      <SidebarIcon />
                    </SidebarTrigger>
                  )}
                </LayoutHeader>
              ))}
            {sidebarEnabled && sidebar()}
            {tabMode === "top" && tabs.length > 0 && (
              <LayoutTabs
                className="z-10 border-b bg-background px-6 pt-3 max-md:hidden xl:px-8"
                options={tabs}
              />
            )}
            {children}
          </LayoutBody>
        </Sidebar>
      </LayoutContextProvider>
    </TreeContextProvider>
  );
}
