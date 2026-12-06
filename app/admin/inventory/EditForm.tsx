"use client";

import { useState } from "react";
import { updateInventoryItem } from "@/lib/actions/inventory";
import type { InventoryItem } from "@/app/generated/prisma/client";
import ConfirmModal from "./ConfirmModal";

interface EditFormProps {
  item: InventoryItem;
  onClose: () => void;
}

export function EditForm({ item, onClose }: EditFormProps) {
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    setFormData(formData);
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    if (!formData) return;

    setIsLoading(true);
    setMessage("");
    setErrors(null);

    try {
      // TODO: Call updateInventoryItem with BOTH the itemId AND formData
      // Hint: const result = await updateInventoryItem(item.id, formData)
      const result = await updateInventoryItem(item.id, formData);

      // TODO: Handle the result (same pattern as AddItemForm)
      // If success, close the modal after 1 second
      if (result.errors) {
        setErrors(result.errors);
        setShowConfirm(false);
      } else if (result.success) {
        setMessage(result.success);

        setTimeout(() => {
          onClose();
        }, 1000);
      }
    } catch (err) {
      setMessage("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6">
        <h2 className="mb-4 text-xl font-bold">Edit Item</h2>

        {message && (
          <div className="mb-4 rounded bg-green-100 p-3 text-green-700">
            {message}
          </div>
        )}

        {errors && (
          <div className="mb-4 rounded bg-red-100 p-3 text-red-700">
            {Object.entries(errors).map(([field, messages]) => (
              <div key={field}>
                <strong>{field}:</strong> {(messages as string[]).join(", ")}
              </div>
            ))}
          </div>
        )}

        <form
          // onSubmit={() => setShowConfirm(true)}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium">Item Name</label>
            {/* TODO: Pre-fill with item.name using defaultValue */}
            <input
              name="name"
              defaultValue={item.name}
              className="w-full rounded border p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Category</label>
            {/* TODO: Pre-fill with item.category */}
            <input
              name="category"
              defaultValue={item.category}
              className="w-full rounded border p-2"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium">Total Stock</label>
              {/* TODO: Pre-fill with item.totalStock */}
              <input
                name="totalStock"
                type="number"
                defaultValue={item.totalStock}
                className="w-full rounded border p-2"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium">
                Available Stock
              </label>
              {/* TODO: Pre-fill with item.availableStock */}
              <input
                name="availableStock"
                type="number"
                defaultValue={item.availableStock}
                className="w-full rounded border p-2"
                required
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              {isLoading ? "Updating..." : "Update Item"}
            </button>
          </div>

          {showConfirm && (
            <ConfirmModal
              isOpen={showConfirm}
              title="Edit this item?"
              message="This action cannot be undone."
              confirmText="Edit"
              onConfirm={handleConfirm}
              //   onConfirm={() => setShowConfirm(false)}
              onCancel={() => setShowConfirm(false)}
            />
          )}
        </form>
      </div>
    </div>
  );
}
