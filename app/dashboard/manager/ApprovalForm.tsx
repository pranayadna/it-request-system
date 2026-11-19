"use client";

import { useState } from "react";
import { updateRequestStatus } from "@/app/actions/manager";

// interface ApprovalFormProps {
//   requestId: number;
// }

export function ApprovalForm({ request }: ApprovalFormProps) {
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
    e: React.FormEvent<HTMLFormElement>,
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
      setMessage(result.error);
    } else if (result.success) {
      setMessage(result.success);
      setComment(""); // Clear form on success
    }

    setIsLoading(false);
  };

  return (
    <div className="flex-1 rounded-lg border border-gray-200 bg-white p-6">
      {/* <h1 className="mb-6 text-2xl font-bold">Manager Approval Dashboard</h1> */}
      {/* {request.length === 0 ? (
            <p className="text-gray-500">No pending requests to review. Great job!</p>
          ) : (
            {request.map((req) => (
              ))}
              </div>
              )} */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="space-y-6">
          <div className="mb-4 flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold">{request.item.name}</h3>
              <p className="text-sm text-gray-600">
                Requested by{" "}
                <span className="font-medium">{request.employee.name}</span> on{" "}
                {new Date(request.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <span className="rounded bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
              {request.status}
            </span>
          </div>

          <div className="mb-4 rounded bg-gray-50 p-3">
            <p className="text-sm font-medium text-gray-700">Justification:</p>
            <p className="text-sm text-gray-600 italic">
              &quot;{request.justification}&quot;
            </p>
          </div>
        </div>
      </div>

      {request.status === "PENDING_MANAGER" ? (
        <form className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Manager Comment (Required)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={2}
              className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
              placeholder="e.g., Approved for new hire setup."
              required
            />
          </div>

          {message && (
            <p
              className={`text-sm ${message.includes("Failed") || message.includes("Unauthorized") ? "text-red-600" : "text-green-600"}`}
            >
              {message}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "APPROVED")}
              disabled={isLoading}
              className="flex-1 rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:bg-gray-400"
            >
              {isLoading ? "Processing..." : "Approve Request"}
            </button>
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "REJECTED")}
              disabled={isLoading}
              className="flex-1 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:bg-gray-400"
            >
              {isLoading ? "Processing..." : "Reject Request"}
            </button>
          </div>
        </form>
      ) : (
        // <div className="">
        <div className="mb-4 rounded bg-gray-50 p-3">
          {/* <p className="text-sm font-medium text-gray-700">Justification:</p> */}
          {
            // request.requestHistories.find(request=>)
            rejectedRequest?.comment ? (
              <div className="text-sm text-gray-600 italic font-medium">
                {rejectedRequest.comment}
              </div>
            ) : (
              <p className="text-sm text-gray-600 italic font-medium">
                {/* &quot;{request.justification}&quot; */}
                Approved. IT will hand it over. Only IT admins can record the
                asset tag and mark it fulfilled.
              </p>
            )
          }
        </div>

        // </div>
      )}
    </div>
  );
}
