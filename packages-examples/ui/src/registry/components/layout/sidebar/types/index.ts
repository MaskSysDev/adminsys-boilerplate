import type { ReactNode } from "react";

export interface SidebarItem {
  label: string;
  href: string;
}

export interface SidebarProps {
  label?: string;
  logo?: ReactNode;
  logoIcon?: ReactNode;
  navSections?: {
    label?: string;
    items?: {
      label: string;
      href: string;
      path: string;
      subItems?: SidebarItem[];
    }[];
  }[];
  navSecondary?: SidebarItem[];
}
