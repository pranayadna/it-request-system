"use client";

import { useState } from "react";
import { InventoryNewItemForm } from "./InventoryNewItemForm";

export function AddItemButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded bg-blue-500 px-3 py-1 text-sm text-white hover:bg-blue-600"
      >
        + Add Item
      </button>

      {isOpen && <InventoryNewItemForm onClose={() => setIsOpen(false)} />}
    </>
  );
}
