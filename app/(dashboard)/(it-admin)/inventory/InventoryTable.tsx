"use client";

import { Fragment, useCallback, useState } from "react";
import MobileSheet from "@/components/layout/MobileSheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatDate, getCategoryIcon } from "@/lib/utils";
import { ITEM_STATUS_CONFIG, UNIT_STATUS_CONFIG } from "./inventoryStatus";
import { InventoryDetails } from "./InventoryDetails";
import type { InventoryItemWithUnits, UnitWithAssignee } from "@/lib/types";

const headClass =
  "h-10 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-500";

export function InventoryTable({
  inventoryItems,
}: {
  inventoryItems: InventoryItemWithUnits[];
}) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const toggleExpanded = (id: number) =>
    setExpandedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // Derive from fresh props so the panel updates after revalidatePath
  const selectedItem =
    inventoryItems.find((item) => item.id === selectedId) ?? inventoryItems[0];

  // Mobile only: item details (incl. units) open in a bottom sheet
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const sheetItem = inventoryItems.find((item) => item.id === selectedId);

  if (inventoryItems.length === 0) {
    return (
      <div className="mx-4 mt-6 rounded-xl border border-stone-200 bg-white p-6 text-sm text-gray-500 lg:mx-6">
        No inventory items yet.
      </div>
    );
  }

  return (
    <div className="mt-6 flex gap-6 px-4 lg:px-6">
      {/* Mobile: tappable cards; units are listed in the details sheet */}
      <ul className="flex w-full flex-col gap-2.5 lg:hidden">
        {inventoryItems.map((item) => {
          const Icon = getCategoryIcon(item.category);
          const status = ITEM_STATUS_CONFIG[item.status];
          const assignedCount = item.units.filter(
            (unit) => unit.status === "ASSIGNED",
          ).length;

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setSheetOpen(true);
                }}
                className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-stone-200 bg-white p-3.5 text-left"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F1F2F4]">
                  <Icon />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        ITM-{item.id} . {item.category}
                      </p>
                    </div>
                    {status && (
                      <Badge className={cn(status.badge, "shrink-0")}>
                        {status.label}
                      </Badge>
                    )}
                  </div>
                  <div className="mt-2 flex gap-4 text-xs text-[#4A4C52]">
                    <span>
                      <span className="font-semibold text-gray-900">
                        {item.availableStock}
                      </span>{" "}
                      of {item.totalStock} in stock
                    </span>
                    <span>
                      <span className="font-semibold text-gray-900">
                        {assignedCount}
                      </span>{" "}
                      assigned
                    </span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {/* lg and up: table + side panel */}
      <div className="relative hidden min-w-0 flex-1 lg:block">
        <div className="bg-white border border-stone-200 rounded-xl absolute inset-0 h-fit overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-stone-200 bg-stone-50 hover:bg-stone-50">
                {["Item", "Category", "In Stock", "Assigned", "Status"].map(
                  (label) => (
                    <TableHead key={label} className={headClass}>
                      {label}
                    </TableHead>
                  ),
                )}
                <TableHead className={cn(headClass, "text-right")}>
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryItems.map((item) => {
                const Icon = getCategoryIcon(item.category);
                const isSelected = item.id === selectedItem?.id;
                const assignedCount = item.units.filter(
                  (unit) => unit.status === "ASSIGNED",
                ).length;
                const status = ITEM_STATUS_CONFIG[item.status];

                const isExpanded = expandedIds.has(item.id);

                return (
                  <Fragment key={item.id}>
                    <TableRow
                      onClick={() => setSelectedId(item.id)}
                      data-state={isSelected ? "selected" : undefined}
                      className={cn(
                        "cursor-pointer border-stone-100 [&>td]:px-4 [&>td]:py-3",
                        // Left accent on the selected row
                        "[&>td:first-child]:border-l-2 [&>td:first-child]:border-l-transparent",
                        isSelected &&
                          "bg-blue-50/60 hover:bg-blue-50/60 data-[state=selected]:bg-blue-50/60 [&>td:first-child]:border-l-blue-500",
                      )}
                    >
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F2F4]">
                            <Icon />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              ITM-{item.id}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <span className="text-sm text-[#4A4C52]">
                          {item.category}
                        </span>
                      </TableCell>

                      <TableCell>
                        <p className="text-sm font-medium text-gray-900">
                          {item.availableStock}
                        </p>
                        <p className="text-xs text-gray-500">
                          of {item.totalStock}
                        </p>
                      </TableCell>

                      <TableCell>
                        <span className="text-sm text-[#4A4C52]">
                          {assignedCount}
                        </span>
                      </TableCell>

                      <TableCell>
                        {status && (
                          <Badge className={status.badge}>{status.label}</Badge>
                        )}
                      </TableCell>

                      <TableCell className="text-right">
                        <Button
                          type="button"
                          size="sm"
                          variant={isExpanded ? "default" : "outline"}
                          onClick={() => {
                            // Row click still selects it for the side panel
                            setSelectedId(item.id);
                            toggleExpanded(item.id);
                          }}
                        >
                          Units ({item.units.length})
                          <span
                            className={cn(
                              "transition-transform",
                              isExpanded && "rotate-180",
                            )}
                          >
                            ▾
                          </span>
                        </Button>
                      </TableCell>
                    </TableRow>

                    {isExpanded && (
                      <TableRow className="border-stone-100 bg-stone-50/60 hover:bg-stone-50/60">
                        <TableCell colSpan={6} className="px-4 py-4">
                          <UnitsTable units={item.units} />
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <aside className="hidden w-85 shrink-0 lg:block">
        {selectedItem && (
          <InventoryDetails key={selectedItem.id} item={selectedItem} />
        )}
      </aside>

      <MobileSheet
        open={sheetOpen && !!sheetItem}
        onClose={closeSheet}
        title="Item details"
      >
        {sheetItem && <InventoryDetails key={sheetItem.id} item={sheetItem} />}
      </MobileSheet>
    </div>
  );
}

function UnitsTable({ units }: { units: UnitWithAssignee[] }) {
  if (units.length === 0) {
    return <p className="text-sm text-gray-500">No units for this item.</p>;
  }

  return (
    <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-stone-200 bg-stone-50 hover:bg-stone-50">
            {["Asset Tag", "Status", "Assigned To", "Added"].map((label) => (
              <TableHead key={label} className={headClass}>
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {units.map((unit) => {
            const status = UNIT_STATUS_CONFIG[unit.status];
            return (
              <TableRow
                key={unit.id}
                className="border-stone-100 [&>td]:px-4 [&>td]:py-2.5"
              >
                <TableCell>
                  <span className="text-sm font-medium text-gray-900">
                    UNIT-{unit.id}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge className={status.badge}>{status.label}</Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-[#4A4C52]">
                    {unit.assigned?.name ?? "—"}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-xs text-gray-500">
                    {formatDate(unit.createdAt)}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
