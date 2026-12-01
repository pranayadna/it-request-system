import type { RequestStatus } from "@/app/generated/prisma/enums";
import type { RequestWithItem } from "@/lib/types";
import type { ComponentType } from "react";
import LaptopIcon from "@/components/icon/LaptopIcon";
import MonitorIcon from "@/components/icon/MonitorIcon";
import PhoneIcon from "@/components/icon/PhoneIcon";
import DefaultIcon from "@/components/icon/DefaultIcon";

export { cn } from "cn";

export const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export type StatusMessage = (request: RequestWithItem) => string;
export type StatusMessages = Record<RequestStatus, StatusMessage>;

// Shared label + badge style for every status
export const STATUS_CONFIG: Record<
  RequestStatus,
  { label: string; badge: string }
> = {
  PENDING_MANAGER: { label: "Pending", badge: "bg-orange-100 text-orange-900" },
  APPROVED: { label: "Approved", badge: "bg-blue-100 text-blue-900" },
  REJECTED: { label: "Rejected", badge: "bg-red-100 text-red-900" },
  FULFILLED: { label: "Fulfilled", badge: "bg-green-100 text-green-900" },
};

// Default (long) messages
export const STATUS_MESSAGES: StatusMessages = {
  PENDING_MANAGER: () => "Waiting for manager approval.",
  APPROVED: () => "Approved by your manager. IT is preparing it for pickup.",
  REJECTED: (r) => r.justification,
  FULFILLED: (r) =>
    `Picked up from the IT desk on ${formatDate(r.createdAt)}. Asset tag KD-${r.id}${r.item.id}.`,
};

// Short messages for compact views (e.g. tables)
export const STATUS_SHORT_MESSAGES: StatusMessages = {
  PENDING_MANAGER: () => "Awaiting manager",
  APPROVED: () => "IT is preparing it",
  REJECTED: () => "Request rejected",
  FULFILLED: (r) => `Picked up ${formatDate(r.createdAt)}`,
};

// Icon component per item category (keys must match `Item.category` values)
export const ICON_CATEGORY: Record<string, ComponentType> = {
  Laptop: LaptopIcon,
  Monitor: MonitorIcon,
  Smartphone: PhoneIcon,
};

// Icon for a category, falling back to a generic icon when none is defined
export const getCategoryIcon = (category: string): ComponentType =>
  ICON_CATEGORY[category] ?? DefaultIcon;

export const statsCards: {
  status: RequestStatus;
  label: string;
  style: string;
}[] = [
  {
    status: "PENDING_MANAGER",
    label: "Waiting for Approval",
    style: "text-[#9A3A0C]",
  },
  {
    status: "APPROVED",
    label: "Approved, being prepared",
    style: "text-[#22367E]",
  },
  { status: "FULFILLED", label: "Fulfilled", style: "text-[#1C5531]" },
  { status: "REJECTED", label: "Rejected", style: "text-[#8E1F1F]" },
];

export const statsCardManager = [
  {
    label: "Awaiting approval",
  },
  {
    label: "Approved, to fulfill",
  },
  { label: "Fulfilled this month" },
];
