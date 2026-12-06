"use client";

import { useCallback, useState } from "react";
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
import { cn, formatDate, getCategoryIcon, STATUS_CONFIG } from "@/lib/utils";
import { ApprovalForm } from "./ApprovalForm";
import { Button } from "@/components/ui/button";
import type { RequestStatus } from "@/app/generated/prisma/enums";
import type { RequestWithDetails } from "@/lib/types";

// Short status text from the manager's point of view
const MANAGER_SHORT_MESSAGES: Record<RequestStatus, string> = {
  PENDING_MANAGER: "Needs your review",
  APPROVED: "Waiting for IT",
  REJECTED: "You rejected it",
  FULFILLED: "Handed over",
};

export function ApprovalTable({
  approvalRequests,
}: {
  approvalRequests: RequestWithDetails[];
}) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  // Mobile only: the review form opens in a bottom sheet
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  // Derive from fresh props so the form sees the updated status after revalidatePath
  const selectedRequest =
    approvalRequests.find((r) => r.id === selectedId) ??
    // List is sorted newest-first, so this is the newest pending request
    approvalRequests.find((r) => r.status === "PENDING_MANAGER") ??
    approvalRequests[0];

  if (approvalRequests.length === 0) {
    return (
      <div className="mx-4 mt-6 rounded-xl border border-stone-200 bg-white p-6 text-sm text-gray-500 lg:mx-6">
        No requests from your team yet.
      </div>
    );
  }

  return (
    <div className="mt-6 flex gap-6 px-4 lg:px-6">
      {/* Mobile: tappable cards; tapping opens the review sheet */}
      <ul className="flex w-full flex-col gap-2.5 lg:hidden">
        {approvalRequests.map((request) => {
          const Icon = getCategoryIcon(request.item.category);
          const isPending = request.status === "PENDING_MANAGER";

          return (
            <li key={request.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(request.id);
                  setSheetOpen(true);
                }}
                className={cn(
                  "flex w-full cursor-pointer flex-col gap-3 rounded-xl border bg-white p-3.5 text-left",
                  isPending
                    ? "border-l-[3px] border-stone-200 border-l-[#2B4BB9]"
                    : "border-stone-200",
                )}
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {request.employee.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      REQ-{request.id} . {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <Badge
                    className={cn(STATUS_CONFIG[request.status].badge, "shrink-0")}
                  >
                    {STATUS_CONFIG[request.status].label}
                  </Badge>
                </div>

                <div className="flex w-full items-center gap-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F2F4]">
                    <Icon />
                  </div>
                  <span className="min-w-0 flex-1 truncate text-sm text-[#4A4C52]">
                    {request.item.name}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 text-xs font-semibold",
                      isPending ? "text-[#2B4BB9]" : "text-gray-500",
                    )}
                  >
                    {isPending ? "Review →" : MANAGER_SHORT_MESSAGES[request.status]}
                  </span>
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
                {["Request", "Requester", "Item", "Status"].map((label) => (
                  <TableHead
                    key={label}
                    className="h-10 px-4 text-[11px] font-semibold uppercase tracking-wide text-gray-500"
                  >
                    {label}
                  </TableHead>
                ))}
                <TableHead className="h-10 px-4 text-right text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {approvalRequests.map((request) => {
                const Icon = getCategoryIcon(request.item.category);
                const isSelected = request.id === selectedRequest?.id;
                const isPending = request.status === "PENDING_MANAGER";

                return (
                  <TableRow
                    key={request.id}
                    onClick={() => setSelectedId(request.id)}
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
                      <p className="text-sm font-medium text-gray-900">
                        REQ-{request.id}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(request.createdAt)}
                      </p>
                    </TableCell>

                    <TableCell>
                      <p className="text-sm font-medium text-gray-900">
                        {request.employee.name}
                      </p>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F2F4]">
                          <Icon />
                        </div>
                        <span className="text-sm text-[#4A4C52]">
                          {request.item.name}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col items-start gap-1">
                        <Badge className={STATUS_CONFIG[request.status].badge}>
                          {STATUS_CONFIG[request.status].label}
                        </Badge>
                        <span className="text-[11px] text-gray-500">
                          {MANAGER_SHORT_MESSAGES[request.status]}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-right">
                      {/* Approve/Reject need a comment, so they open the side form */}
                      <div className="inline-flex gap-1.5">
                        {isPending && (
                          <>
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => setSelectedId(request.id)}
                            >
                              Approve
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedId(request.id)}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedId(request.id)}
                        >
                          Details
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <aside className="hidden w-85 shrink-0 lg:block">
        {selectedRequest && (
          <ApprovalForm key={selectedRequest.id} request={selectedRequest} />
        )}
      </aside>

      <MobileSheet
        open={sheetOpen && !!selectedRequest}
        onClose={closeSheet}
        title="Review request"
      >
        {selectedRequest && (
          <ApprovalForm key={selectedRequest.id} request={selectedRequest} />
        )}
      </MobileSheet>
    </div>
  );
}
