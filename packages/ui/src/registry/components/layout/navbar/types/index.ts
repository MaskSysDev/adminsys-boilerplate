import type { ReactNode } from "react";

export interface NavItem {
  label: string;
  href: string;
}

export interface Navbar {
  label?: string;
  logo?: ReactNode | string;
  logoIcon?: ReactNode;
  logoResponsive?: boolean;
  position?: string; // "start" | "left" | "center" | "right" | "end"
  navItems?: NavItem[];
}
