"use client";

import ItemCard from "./ItemCard";
import type { InventoryItem } from "@/app/generated/prisma/client";
import type { RequestWithHistory } from "@/lib/types";
import RequestCard from "./RequestCard";
import { useCallback, useMemo, useState } from "react";
import { Search } from "lucide-react";
import ActiveRequestsCard from "./ActiveRequestsCard";
import MobileSheet from "../layout/MobileSheet";

interface CatalogClientProps {
  inventoryItems: InventoryItem[];
  requests: RequestWithHistory[];
}

const plural = (word: string) => (word.endsWith("s") ? word : `${word}s`);

export default function CatalogClient({
  inventoryItems,
  requests,
}: CatalogClientProps) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [createdRequestId, setCreatedRequestId] = useState<number | null>(null);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  // Mobile only: the request form opens in a bottom sheet
  const [sheetOpen, setSheetOpen] = useState(false);

  const tabs = useMemo(() => {
    const categories = [...new Set(inventoryItems.map((i) => i.category))];
    return [
      { id: "all", label: "All", count: inventoryItems.length },
      ...categories.map((c) => ({
        id: c,
        label: plural(c),
        count: inventoryItems.filter((i) => i.category === c).length,
      })),
    ];
  }, [inventoryItems]);

  const q = query.trim().toLowerCase();
  const visibleItems = inventoryItems.filter(
    (i) =>
      (category === "all" || i.category === category) &&
      (!q || `${i.name} ${i.category}`.toLowerCase().includes(q)),
  );

  const handleRequestSuccess = (requestId: number) => {
    setCreatedRequestId(requestId);
    setSelectedItem(null); // close the form so the success panel can render
  };

  const handleSelect = (item: InventoryItem | null) => {
    setSelectedItem(item);
    setSheetOpen(item !== null); // Cancel closes the sheet too
    if (item) setCreatedRequestId(null); // hide old success message when picking a new item
  };

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
    setSelectedItem(null);
  }, []);

  const requestCard = (
    <RequestCard
      selectedItem={selectedItem}
      handleSelect={handleSelect}
      handleRequestSuccess={handleRequestSuccess}
      createdRequestId={createdRequestId}
    />
  );

  return (
    <div className="flex flex-col gap-6 px-4 lg:flex-row lg:items-start lg:px-6">
      <section className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-4.5">
        {/* Phones: scrollable pill row. lg: wrapping square chips. */}
        <div
          role="tablist"
          aria-label="Category"
          className="-mx-4 flex gap-1.5 overflow-x-auto px-4 scrollbar-none lg:mx-0 lg:flex-wrap lg:px-0"
        >
          {tabs.map((t) => {
            const active = category === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(t.id)}
                className={`flex h-9.5 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-xs font-medium lg:gap-2 lg:rounded-md lg:px-3.5 ${
                  active
                    ? "border-[#17181C] bg-[#17181C] text-white"
                    : "border-[#DEDED9] bg-white text-[#17181C] hover:border-[#B5B7BD]"
                }`}
              >
                {t.label}
                <span
                  className={`font-mono text-[10px] ${active ? "text-[#C9CBD1]" : "text-[#6B6D74]"}`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative lg:-mt-1.5 lg:max-w-90">
          <Search
            className="pointer-events-none absolute top-3 left-2.75 size-3.5 text-[#55575E]"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search the catalog"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or category"
            className="h-11 w-full rounded-md border border-[#CFCFCA] bg-white pr-2.5 pl-8 text-[15px] placeholder:text-[#8A8C93] focus:border-[#2B4BB9] focus:outline-none lg:h-9.5 lg:text-[13px]"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] sm:gap-4">
          {visibleItems.map((item) => (
            <ItemCard
              item={item}
              key={item.id}
              selected={selectedItem?.id === item.id}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {visibleItems.length === 0 && (
          <p className="py-7 text-center text-[13px] text-[#55575E]">
            {q
              ? `No items match “${query.trim()}”. Try another name, or ask IT for a different item.`
              : "No items in this category yet."}
          </p>
        )}
      </section>

      {/* Desktop side panel. On phones the form opens in a sheet and the
          request list lives under the My requests tab. */}
      <aside className="hidden w-85 shrink-0 flex-col gap-4 text-sm lg:flex lg:mt-14">
        {requestCard}
        <ActiveRequestsCard requests={requests} />
      </aside>

      <MobileSheet open={sheetOpen} onClose={closeSheet} title="New request">
        {requestCard}
      </MobileSheet>
    </div>
  );
}
