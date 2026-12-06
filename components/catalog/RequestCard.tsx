"use client";

import Link from "next/link";
import RequestForm from "@/components/catalog/RequestForm";
import { InventoryItem } from "@/app/generated/prisma/client";

interface RequestCardProps {
  selectedItem: InventoryItem | null;
  createdRequestId: number | null;
  handleSelect: (selectedItem: InventoryItem | null) => void;
  handleRequestSuccess: (createdRequestId: number) => void;
}

export default function RequestCard({
  selectedItem,
  createdRequestId,
  handleSelect,
  handleRequestSuccess,
}: RequestCardProps) {
  return (
    <div className="rounded-[10px] border border-[#E3E3DF] bg-white p-5">
      <h2 className="mb-2.5 text-sm font-semibold text-[#17181C]">New request</h2>

      {selectedItem ? (
        <RequestForm
          // Remount when the item changes so the form resets
          key={selectedItem.id}
          itemName={selectedItem.name}
          itemId={selectedItem.id}
          onSelect={handleSelect}
          onSuccess={handleRequestSuccess}
        />
      ) : (
        <p className="text-xs leading-normal text-[#55575E]">
          Pick an item from the catalog to start a request.
        </p>
      )}

      {createdRequestId && !selectedItem && (
        <div
          role="status"
          className="mt-3 flex flex-col gap-1 rounded-lg bg-[#E9F5EC] px-3 py-2.5"
        >
          <span className="text-xs font-semibold text-[#1C5531]">
            Request REQ-{createdRequestId} sent
          </span>
          <span className="text-[11px] leading-snug text-[#34363D]">
            It&apos;s waiting for your manager to approve. You can follow it in{" "}
            <Link href="/my-requests" className="font-medium text-[#2B4BB9] underline">
              My requests
            </Link>
            .
          </span>
        </div>
      )}
    </div>
  );
}
