import { Role } from "@/app/generated/prisma/enums";

export const navigation = [
  {
    name: "Catalog",
    href: "/catalog",
    roles: [Role.EMPLOYEE, Role.MANAGER, Role.IT_ADMIN],
  },
  {
    name: "My Requests",
    href: "/my-requests",
    roles: [Role.EMPLOYEE, Role.MANAGER, Role.IT_ADMIN],
  },
  {
    name: "Fulfillment queue",
    href: "/fulfillments",
    roles: [Role.IT_ADMIN],
  },
  {
    name: "Inventory",
    href: "/inventory",
    roles: [Role.IT_ADMIN],
  },
  {
    name: "Approvals",
    href: "/approvals",
    roles: [Role.MANAGER],
  },
  // {
  //   name: "Users",
  //   href: "/users",
  //   roles: [Role.ADMIN],
  // },
];
