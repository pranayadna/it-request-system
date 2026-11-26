"use client";

import { useState } from "react";
import { deleteInventoryItem } from "@/lib/actions/inventory";
import ConfirmModal from "./ConfirmModal";

interface DeleteButtonProps {
  itemId: number;
  itemName: string;
}

export function DeleteButton({ itemId, itemName }: DeleteButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    // TODO: Add confirmation logic
    // 1. Show a confirm dialog (window.confirm or custom modal)
    // 2. If confirmed, call deleteInventoryItem(itemId)
    // 3. Handle the result (show success/error message)

    // window.confirm('test')
    setShowConfirm(true);

    const response = await deleteInventoryItem(itemId);
    if (response.success) {
      setShowConfirm(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowConfirm(true)}
        // onClick={handleDelete}
        disabled={isDeleting}
        className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 disabled:bg-gray-400"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>

      {/* TODO: Add a confirmation modal/dialog */}
      {/* When showConfirm is true, display:
          - "Are you sure you want to delete {itemName}?"
          - Cancel button
          - Confirm Delete button (calls handleDelete)
      */}
      {showConfirm && (
        <ConfirmModal
          isOpen={isOpen}
          title="Delete this item?"
          message="This action cannot be undone."
          confirmText="Delete"
          onConfirm={handleDelete}
          onCancel={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
