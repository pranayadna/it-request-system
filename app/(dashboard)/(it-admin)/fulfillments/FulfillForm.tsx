"use client";

import { useState } from "react";
import { fulfillRequest } from "@/lib/actions/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, STATUS_CONFIG } from "@/lib/utils";
import type { RequestWithDetails } from "@/lib/types";

export function FulfillForm({ request }: { request: RequestWithDetails }) {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // The manager's approval comment, if any
  const approval = request.requestHistories.find(
    (h) => h.newStatus === "APPROVED",
  );
  const inStock = request.item.availableStock > 0;

  const handleFulfill = async () => {
    setIsLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("requestId", request.id.toString());

    const result = await fulfillRequest(formData);

    if (result.error) {
      setIsError(true);
      setMessage(result.error);
    } else if (result.success) {
      setIsError(false);
      setMessage(result.success);
    }

    setIsLoading(false);
  };

  const { label, badge } = STATUS_CONFIG[request.status];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5.5">
      {/* Header — same layout as ApprovalForm */}
      <div className="flex justify-between items-center mb-3.5">
        <div>
          <p className="text-xs text-gray-600 font-normal">
            REQ-{request.id} . {formatDate(request.createdAt)}
          </p>
          <h2 className="text-base leading-snug font-bold text-gray-900">
            {request.item.name}
          </h2>
        </div>
        <Badge className={badge}>{label}</Badge>
      </div>

      <hr className="border border-stone-200 my-4" />

      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-gray-900">Requested by</h2>
        <p className="font-semibold text-sm text-gray-900">
          {request.employee.name}
        </p>
      </div>

      <hr className="border border-stone-200 my-4" />

      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-gray-900">Justification</h2>
        <p className="text-sm text-gray-600 font-normal">
          {request.justification}
        </p>
      </div>

      {approval?.comment && (
        <>
          <hr className="border border-stone-200 my-4" />
          <div className="space-y-3">
            <h2 className="text-xs font-semibold text-gray-900">
              Manager note
            </h2>
            <p className="text-sm text-gray-600 font-normal">
              {approval.comment}
            </p>
          </div>
        </>
      )}

      <hr className="border border-stone-200 my-4" />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold text-gray-900">Stock</h2>
          <span
            className={`text-sm ${inStock ? "text-gray-900" : "font-medium text-red-700"}`}
          >
            {inStock
              ? `${request.item.availableStock} of ${request.item.totalStock} available`
              : "Out of stock"}
          </span>
        </div>

        {message && (
          <p
            className={`text-xs ${isError ? "text-red-600" : "text-green-700"}`}
          >
            {message}
          </p>
        )}

        <Button
          type="button"
          className="w-full"
          onClick={handleFulfill}
          disabled={isLoading || !inStock}
        >
          {isLoading ? "Processing..." : "Mark as fulfilled"}
        </Button>
        <p className="text-[11px] text-gray-500">
          Takes one unit out of stock and records the handover.
        </p>
      </div>
    </div>
  );
}
