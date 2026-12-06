"use client";

import { useState, useEffect } from "react";
import { createRequest } from "@/lib/actions/request";
import { getAvailableItems } from "@/lib/actions/inventory";
import type { InventoryItem } from "@/app/generated/prisma/client";

export function RequestForm({ selectedItem }: { selectedItem: InventoryItem }) {
  // const [items, setItems] = useState<InventoryItem[]>([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  // const [selectedItem, setSelectedItem] = useState("");

  console.log("selectedItemId:", typeof selectedItem.id);

  // Fetch available items on mount
  // useEffect(() => {
  //   getAvailableItems().then(setItems);
  // }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Capture the form now — e.currentTarget becomes null after an await
    const form = e.currentTarget;
    setIsLoading(true);
    setMessage("");
    setErrors(null);

    try {
      const formData = new FormData(form);
      formData.set("itemId", String(selectedItem.id));
      const result = await createRequest(formData);

      if (result.error) {
        setErrors(result.error);
      } else if (result.success) {
        setMessage(result.success);
        form.reset();
      }
    } catch {
      setErrors("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 max-w-md rounded-lg border border-gray-200 bg-white p-6">
      <h2 className="mb-4 text-xl font-semibold">Request an Item</h2>

      {message && (
        <div className="mb-4 rounded bg-green-100 p-3 text-green-700">
          {message}
        </div>
      )}

      {errors && (
        <div className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {typeof errors === "string" ? errors : JSON.stringify(errors)}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Item</label>
          <p className="w-full rounded border bg-gray-100 p-2">
            {/* {items.find((item) => item.id === selectedItemId)?.name} */}
            {selectedItem.name}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium">Justification</label>
          <textarea
            name="justification"
            rows={4}
            className="w-full rounded border p-2"
            placeholder="Explain why you need this item..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          // className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
          className="flex w-full items-center justify-center gap-2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-blue-600"
        >
          {isLoading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          )}

          {isLoading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}
