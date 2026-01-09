/** biome-ignore-all lint/suspicious/noArrayIndexKey: Avoid using the index of an array as key property in an element. */
import type { HTMLAttributes } from "react";

import type { LinkItemType } from "@/components/layout/link-item";
import type * as Base from "@/components/layout/sidebar/base";

type InternalComponents = Pick<
  typeof Base,
  | "SidebarFolder"
  | "SidebarFolderLink"
  | "SidebarFolderContent"
  | "SidebarFolderTrigger"
  | "SidebarItem"
>;

export function createLinkItemRenderer({
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
}: InternalComponents) {
  /**
   * Render sidebar items from page tree
   */
  return function SidebarLinkItem({
    item,
    ...props
  }: HTMLAttributes<HTMLElement> & {
    item: Exclude<LinkItemType, { type: "icon" }>;
  }) {
    if (item.type === "custom") {
      return <div {...props}>{item.children}</div>;
    }

    if (item.type === "menu") {
      return (
        <SidebarFolder {...props}>
          {item.url ? (
            <SidebarFolderLink external={item.external} href={item.url}>
              {item.icon}
              {item.text}
            </SidebarFolderLink>
          ) : (
            <SidebarFolderTrigger>
              {item.icon}
              {item.text}
            </SidebarFolderTrigger>
          )}
          <SidebarFolderContent>
            {item.items.map((child, i) => (
              <SidebarLinkItem item={child} key={i} />
            ))}
          </SidebarFolderContent>
        </SidebarFolder>
      );
    }

    return (
      <SidebarItem
        external={item.external}
        href={item.url}
        icon={item.icon}
        {...props}
      >
        {item.text}
      </SidebarItem>
    );
  };
}
