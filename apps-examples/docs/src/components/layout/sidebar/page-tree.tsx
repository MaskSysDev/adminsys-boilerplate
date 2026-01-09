/** biome-ignore-all lint/correctness/useExhaustiveDependencies: This hook does not specify its dependency on SidebarItem. */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: Avoid using the index of an array as key property in an element. */
/** biome-ignore-all lint/complexity/noExcessiveCognitiveComplexity: Excessive complexity of 21 detected (max: 20). */
import type * as PageTree from "fumadocs-core/page-tree";
import { useTreeContext, useTreePath } from "fumadocs-ui/contexts/tree";
import { type FC, Fragment, type ReactNode, useMemo } from "react";

import type * as Base from "@/components/layout/sidebar/base";

export interface SidebarPageTreeComponents {
  Item: FC<{ item: PageTree.Item }>;
  Folder: FC<{ item: PageTree.Folder; children: ReactNode }>;
  Separator: FC<{ item: PageTree.Separator }>;
}

type InternalComponents = Pick<
  typeof Base,
  | "SidebarSeparator"
  | "SidebarFolder"
  | "SidebarFolderLink"
  | "SidebarFolderContent"
  | "SidebarFolderTrigger"
  | "SidebarItem"
>;

export function createPageTreeRenderer({
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarSeparator,
  SidebarItem,
}: InternalComponents) {
  function PageTreeFolder({
    item,
    children,
  }: {
    item: PageTree.Folder;
    children: ReactNode;
  }) {
    const path = useTreePath();

    return (
      <SidebarFolder
        active={path.includes(item)}
        collapsible={item.collapsible}
        defaultOpen={item.defaultOpen}
      >
        {item.index ? (
          <SidebarFolderLink
            external={item.index.external}
            href={item.index.url}
          >
            {item.icon}
            {item.name}
          </SidebarFolderLink>
        ) : (
          <SidebarFolderTrigger>
            {item.icon}
            {item.name}
          </SidebarFolderTrigger>
        )}
        <SidebarFolderContent>{children}</SidebarFolderContent>
      </SidebarFolder>
    );
  }

  /**
   * Render sidebar items from page tree
   */
  return function SidebarPageTree(
    components: Partial<SidebarPageTreeComponents>
  ) {
    const { root } = useTreeContext();
    const { Separator, Item, Folder = PageTreeFolder } = components;

    return useMemo(() => {
      function renderSidebarList(items: PageTree.Node[]) {
        return items.map((item, i) => {
          if (item.type === "separator") {
            if (Separator) {
              return <Separator item={item} key={i} />;
            }
            return (
              <SidebarSeparator key={i}>
                {item.icon}
                {item.name}
              </SidebarSeparator>
            );
          }

          if (item.type === "folder") {
            return (
              <Folder item={item} key={i}>
                {renderSidebarList(item.children)}
              </Folder>
            );
          }

          if (Item) {
            return <Item item={item} key={item.url} />;
          }
          return (
            <SidebarItem
              external={item.external}
              href={item.url}
              icon={item.icon}
              key={item.url}
            >
              {item.name}
            </SidebarItem>
          );
        });
      }

      return (
        <Fragment key={root.$id}>{renderSidebarList(root.children)}</Fragment>
      );
    }, [Folder, Item, Separator, root]);
  };
}
