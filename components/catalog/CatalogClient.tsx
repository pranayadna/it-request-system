"use client";

import ItemCard from "./ItemCard";
import { InventoryItem, Prisma } from "@/app/generated/prisma/client";
import RequestCard from "./RequestCard";
import { useState } from "react";
import ActiveRequestsCard from "./ActiveRequestsCard";

type RequestWithItem = Prisma.RequestGetPayload<{ include: { item: true } }>;

interface CatalogClientProps {
  inventoryItems: InventoryItem[];
  requests: RequestWithItem[];
}

export default function CatalogClient({
  inventoryItems,
  requests,
}: CatalogClientProps) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [createdRequestId, setCreatedRequestId] = useState<number | null>(null);

  

  const handleRequestSuccess = (requestId: number) => {
    setCreatedRequestId(requestId);
    setSelectedItem(null); // close the form so the success panel can render
  };

  const handleSelect = (item: InventoryItem | null) => {
    setSelectedItem(item);
    if (item) setCreatedRequestId(null); // hide old success message when picking a new item
  };

  return (
    <div className="flex items-start gap-6 px-6 mt-6">
      <div className="flex-1">
        <div className="flex flex-wrap gap-3.5">
          {inventoryItems.map((item) => (
            <ItemCard item={item} key={item.id} onSelect={handleSelect} />
          ))}

          {/* {Array.from({ length: 4 }).map((_, index) => (
            ))} */}
        </div>
      </div>

      <aside className="w-85 shrink-0 text-sm">
        <RequestCard
          selectedItem={selectedItem}
          handleSelect={handleSelect}
          handleRequestSuccess={handleRequestSuccess}
          createdRequestId={createdRequestId}
        />

        <ActiveRequestsCard requests={requests} />
      </aside>
    </div>
  );
}
