import type { Prisma } from "@/app/generated/prisma/client";

export type RequestWithItem = Prisma.RequestGetPayload<{
  include: { item: true };
}>;

// Request with everything the approval / fulfillment tables and side panels show
export type RequestWithDetails = Prisma.RequestGetPayload<{
  include: { employee: true; item: true; requestHistories: true };
}>;

export type InventoryItemWithUnits = Prisma.InventoryItemGetPayload<{
  include: { units: { include: { assigned: true } } };
}>;

export type UnitWithAssignee = InventoryItemWithUnits["units"][number];
