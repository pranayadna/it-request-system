"use client";

import RequestForm from "@/components/catalog/RequestForm";
// import ItemCard from "./ItemCard";
// import { useState } from "react";
import { InventoryItem } from "@/app/generated/prisma/client";

interface RequestCardProps {
  selectedItem: InventoryItem | null;
  createdRequestId: number | null;
  //   setSelectedItem: (selectedItem: InventoryItem) => void;
  handleSelect: (selectedItem: InventoryItem | null) => void;
  handleRequestSuccess: (createdRequestId: number) => void;
  //   handleRequestSuccess:
}

export default function RequestCard({
  selectedItem,
  createdRequestId,
  //   setSelectedItem,
  handleSelect,
  handleRequestSuccess,
}: RequestCardProps) {
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-5 mb-5">
      <h2 className="text-base leading-snug font-medium text-gray-900 mb-2">
        New Request
      </h2>
      {!selectedItem && (
        <p className="text-sm text-gray-600">
          Pick an item from the catalog to start a request.
        </p>
      )}

      {
        selectedItem && (
          <RequestForm
            itemName={selectedItem?.name}
            itemId={selectedItem?.id}
            onSelect={handleSelect}
            onSuccess={handleRequestSuccess}
          />
        )
        //   ) :
      }
      {createdRequestId && (
        <div className="bg-[#E9F5EC] rounded-xl border border-stone-200 p-5 my-5">
          <h2 className="text-base leading-snug font-medium text-gray-900 mb-2">
            Request REQ-{createdRequestId} sent
          </h2>
          <p className="text-sm text-gray-600">
            It&apos;s waiting for your manager to approve. You can follow it in{" "}
            <span className="text-blue-500 underline">My requests</span>.
          </p>
        </div>
      )}
    </div>
  );
}
