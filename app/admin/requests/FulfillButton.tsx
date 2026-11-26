"use client";

import { useState } from "react";
import { fulfillRequest } from "@/lib/actions/admin";

interface FulfillButtonProps {
  requestId: number;
  itemName: string;
}

export function FulfillButton({ requestId, itemName }: FulfillButtonProps) {
  const [isFulfilling, setIsFulfilling] = useState(false);
  const [message, setMessage] = useState("");

  const handleFulfill = async () => {
    if (
      !window.confirm(
        `Are you sure you want to fulfill the request for "${itemName}"? This will deduct 1 from inventory.`,
      )
    ) {
      return;
    }

    setIsFulfilling(true);
    setMessage("");

    const formData = new FormData();
    formData.append("requestId", requestId.toString());

    const result = await fulfillRequest(formData);

    if (result.error) {
      setMessage(result.error);
    } else if (result.success) {
      setMessage(result.success);
    }

    setIsFulfilling(false);
  };

  return (
    <div className="text-right">
      <button
        onClick={handleFulfill}
        disabled={isFulfilling}
        className="rounded bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:bg-gray-400"
      >
        {isFulfilling ? "Processing..." : "Fulfill Request"}
      </button>
      {message && (
        <p
          className={`mt-2 text-xs ${message.includes("Failed") || message.includes("out of stock") ? "text-red-600" : "text-green-600"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
