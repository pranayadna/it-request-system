export const ITEM_STATUS_CONFIG = {
  IN_STOCK: { label: "In stock", badge: "bg-green-100 text-green-900" },
  LOW_STOCK: { label: "Low stock", badge: "bg-orange-100 text-orange-900" },
  OUT_OF_STOCK: { label: "Out of stock", badge: "bg-red-100 text-red-900" },
} as const;

export const UNIT_STATUS_CONFIG = {
  IN_STOCK: { label: "In stock", badge: "bg-green-100 text-green-900" },
  ASSIGNED: { label: "Assigned", badge: "bg-blue-100 text-blue-900" },
  IN_REPAIR: { label: "In repair", badge: "bg-orange-100 text-orange-900" },
  RETIRED: { label: "Retired", badge: "bg-stone-200 text-stone-700" },
} as const;
