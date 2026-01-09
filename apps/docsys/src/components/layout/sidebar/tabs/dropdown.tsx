/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: This callback passed to map() iterable method should always return a value. */
"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@adminsys/ui/components/ui/popover";
import { cn } from "@adminsys/ui/lib/cn";
import { usePathname } from "fumadocs-core/framework";
import Link from "fumadocs-core/link";
import { Check, ChevronsUpDown } from "lucide-react";
import { type ComponentProps, type ReactNode, useMemo, useState } from "react";

import { useSidebar } from "@/components/layout/sidebar/base";
import type { SidebarTab } from "@/components/layout/sidebar/tabs";

import { isActive, normalize } from "@/lib/urls";

export interface SidebarTabWithProps extends SidebarTab {
  props?: ComponentProps<"a">;
}

export function SidebarTabsDropdown({
  options,
  placeholder,
  ...props
}: {
  placeholder?: ReactNode;
  options: SidebarTabWithProps[];
} & ComponentProps<"button">) {
  const [open, setOpen] = useState(false);
  const { closeOnRedirect } = useSidebar();
  const pathname = usePathname();

  const selected = useMemo(() => {
    return options.findLast((item) => isTabActive(item, pathname));
  }, [options, pathname]);

  const onClick = () => {
    closeOnRedirect.current = false;
    setOpen(false);
  };

  const item = selected ? (
    <>
      <div className="size-9 shrink-0 empty:hidden md:size-5">
        {selected.icon}
      </div>
      <div>
        <p className="font-medium text-sm">{selected.title}</p>
        <p className="text-muted-foreground text-sm empty:hidden md:hidden">
          {selected.description}
        </p>
      </div>
    </>
  ) : (
    placeholder
  );

  return (
    <Popover onOpenChange={setOpen} open={open}>
      {item && (
        <PopoverTrigger
          {...props}
          className={cn(
            "flex items-center gap-2 rounded-lg border bg-secondary/50 p-2 text-start text-secondary-foreground transition-colors hover:bg-accent data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
            props.className
          )}
        >
          {item}
          <ChevronsUpDown className="ms-auto size-4 shrink-0 text-muted-foreground" />
        </PopoverTrigger>
      )}
      <PopoverContent className="fd-scroll-container flex w-(--radix-popover-trigger-width) flex-col gap-1 p-1">
        {options.map((item) => {
          const isActive = selected && item.url === selected.url;
          if (!isActive && item.unlisted) {
            return;
          }

          return (
            <Link
              href={item.url}
              key={item.url}
              onClick={onClick}
              {...item.props}
              className={cn(
                "flex items-center gap-2 rounded-lg p-1.5 hover:bg-accent hover:text-accent-foreground",
                item.props?.className
              )}
            >
              <div className="size-9 shrink-0 empty:hidden md:mb-auto md:size-5">
                {item.icon}
              </div>
              <div>
                <p className="font-medium text-sm leading-none">{item.title}</p>
                <p className="mt-1 text-[0.8125rem] text-muted-foreground empty:hidden">
                  {item.description}
                </p>
              </div>

              <Check
                className={cn(
                  "ms-auto size-3.5 shrink-0 text-primary",
                  !isActive && "invisible"
                )}
              />
            </Link>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}

export function isTabActive(tab: SidebarTab, pathname: string) {
  if (tab.urls) {
    return tab.urls.has(normalize(pathname));
  }

  return isActive(tab.url, pathname, true);
}
