import { Role } from "@/app/generated/prisma/enums";
import {
  CircleCheck,
  ClipboardList,
  Layers,
  LayoutGrid,
  Package,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  name: string;
  // Shorter label for the mobile bottom tab bar
  mobileName: string;
  href: string;
  icon: LucideIcon;
  roles: Role[];
}

export const navigation: NavItem[] = [
  {
    name: "Catalog",
    mobileName: "Catalog",
    href: "/catalog",
    icon: LayoutGrid,
    roles: [Role.EMPLOYEE, Role.MANAGER, Role.IT_ADMIN],
  },
  {
    name: "My Requests",
    mobileName: "My requests",
    href: "/my-requests",
    icon: ClipboardList,
    roles: [Role.EMPLOYEE, Role.MANAGER, Role.IT_ADMIN],
  },
  {
    name: "Fulfillment queue",
    mobileName: "Queue",
    href: "/fulfillments",
    icon: Package,
    roles: [Role.IT_ADMIN],
  },
  {
    name: "Inventory",
    mobileName: "Inventory",
    href: "/inventory",
    icon: Layers,
    roles: [Role.IT_ADMIN],
  },
  {
    name: "Approvals",
    mobileName: "Approvals",
    href: "/approvals",
    icon: CircleCheck,
    roles: [Role.MANAGER],
  },
];

export const isNavActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);
