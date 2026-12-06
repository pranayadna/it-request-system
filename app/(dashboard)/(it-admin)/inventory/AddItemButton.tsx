"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InventoryNewItemForm } from "./InventoryNewItemForm";

export function AddItemButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        size="lg"
        className="h-11 w-full bg-[#2B4BB9] sm:w-fit lg:h-9"
        onClick={() => setIsOpen(true)}
      >
        + Add Item
      </Button>

      {isOpen && <InventoryNewItemForm onClose={() => setIsOpen(false)} />}
    </>
  );
}
