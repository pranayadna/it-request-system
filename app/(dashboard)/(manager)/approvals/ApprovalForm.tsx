"use client";

import { useState } from "react";
import { updateRequestStatus } from "@/lib/actions/manager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, STATUS_CONFIG } from "@/lib/utils";
import type { RequestWithDetails } from "@/lib/types";

export function ApprovalForm({ request }: { request: RequestWithDetails }) {
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // if (!rejectedRequest) {
  //   return;
  // }

  // console.log("reject comment:", rejectedRequest?.comment);

  const rejectedRequest = request.requestHistories.find(
    (request) => request.newStatus === "REJECTED",
  );

  const handleSubmit = async (
    e: React.SyntheticEvent,
    status: "APPROVED" | "REJECTED",
  ) => {
    e.preventDefault();
    if (!comment.trim()) {
      setMessage("Please provide a comment before approving or rejecting.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    const requestId = request.id;
    const formData = new FormData();
    formData.append("requestId", requestId.toString());
    formData.append("newStatus", status);
    formData.append("comment", comment);

    const result = await updateRequestStatus(formData);

    if (result.error) {
      setMessage(
        typeof result.error === "string"
          ? result.error
          : "Failed: please check your input.",
      );
    } else if (result.success) {
      setMessage(result.success);
      setComment(""); // Clear form on success
    }

    setIsLoading(false);
  };

  const { label, badge } = STATUS_CONFIG[request.status];
  const isError =
    message.includes("Failed") ||
    message.includes("Unauthorized") ||
    message.includes("Please");

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5.5">
      {/* Header — same layout as RequestDetailsCard */}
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

      <hr className="border border-stone-200 my-4" />

      {request.status === "PENDING_MANAGER" ? (
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <label
            htmlFor="manager-comment"
            className="block text-xs font-semibold text-gray-900"
          >
            Your comment <span className="text-gray-600 font-normal">(required)</span>
          </label>
          <Textarea
            id="manager-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="e.g., Approved for new hire setup."
            required
          />

          {message && (
            <p
              className={`text-xs ${isError ? "text-red-600" : "text-green-700"}`}
            >
              {message}
            </p>
          )}

          <div className="flex gap-2">
            <Button
              type="button"
              className="flex-1"
              onClick={(e) => handleSubmit(e, "APPROVED")}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Approve"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={(e) => handleSubmit(e, "REJECTED")}
              disabled={isLoading}
            >
              Reject
            </Button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-gray-900">
            {request.status === "REJECTED" ? "Rejection note" : "Next step"}
          </h2>
          <p className="text-sm text-gray-600 font-normal">
            {request.status === "REJECTED"
              ? rejectedRequest?.comment || "No comment provided."
              : request.status === "FULFILLED"
                ? "Handed over by IT."
                : "Approved. IT will hand it over. Only IT admins can record the asset tag and mark it fulfilled."}
          </p>
        </div>
      )}
    </div>
  );
}
