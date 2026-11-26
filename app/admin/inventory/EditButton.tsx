"use client";

import { useState } from "react";
import type { InventoryItem } from "@/app/generated/prisma/client";
import { EditForm } from "./EditForm";

interface EditButtonProps {
  item: InventoryItem;
}

export function EditButton({ item }: EditButtonProps) {
  const [showEditForm, setShowEditForm] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowEditForm(true)}
        className="rounded bg-yellow-500 px-3 py-1 text-sm text-white hover:bg-yellow-600"
      >
        Edit
      </button>

      {/* TODO: Conditionally render the EditForm modal */}
      {/* When showEditForm is true, show:
          <EditForm item={item} onClose={() => setShowEditForm(false)} />
      */}
      {showEditForm && (
        <EditForm item={item} onClose={() => setShowEditForm(false)} />
      )}
    </>
  );
}
