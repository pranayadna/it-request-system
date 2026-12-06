import type { InventoryItem } from "@/app/generated/prisma/client";
import CategoryIcon from "@/components/icon/CategoryIcon";
import { getStockLevel, STOCK_BADGE } from "@/lib/utils";

interface ItemCardProps {
  item: InventoryItem;
  selected?: boolean;
  onSelect: (item: InventoryItem | null) => void;
}

// Phones: compact row (icon, name, stock, button).
// sm and up: card with a large icon tile, as in the desktop catalog design.
export default function ItemCard({ item, selected = false, onSelect }: ItemCardProps) {
  const { name, category, availableStock } = item;
  const level = getStockLevel(availableStock);
  const available = level !== "out";

  return (
    <article
      className={`flex items-center gap-3 rounded-xl border bg-white p-3 sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-[10px] sm:p-4 ${
        selected ? "border-[#2B4BB9] ring-1 ring-[#2B4BB9]" : "border-[#E3E3DF]"
      }`}
    >
      <div className="flex size-13 shrink-0 items-center justify-center rounded-lg bg-[#F1F1EF] text-[#55575E] sm:mb-4.5 sm:h-25.5 sm:w-full sm:rounded-md">
        <span className="sm:hidden">
          <CategoryIcon category={category} size="sm" />
        </span>
        <span className="hidden sm:block">
          <CategoryIcon category={category} size="lg" />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0.75 sm:flex-none sm:gap-0">
        <h2 className="text-sm leading-tight font-semibold text-[#17181C] sm:mb-1">
          {name}
        </h2>
        <p className="text-[11px] text-[#55575E] sm:mb-3.5">{category}</p>
        <div className="mt-0.75 sm:mt-0 sm:mb-3.5">
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[10px] sm:px-1.75 sm:py-0.75 sm:text-[11px] ${STOCK_BADGE[level]}`}
          >
            {available ? `${availableStock} in stock` : "Out of stock"}
          </span>
        </div>
      </div>

      {available ? (
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Request ${name}`}
          className="h-11 shrink-0 cursor-pointer rounded-md bg-[#2B4BB9] px-4 text-[13px] font-semibold text-white hover:bg-[#1E3690] sm:mt-auto sm:h-9.5 sm:rounded sm:text-xs"
        >
          Request
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="h-11 shrink-0 rounded-md border border-[#DEDED9] bg-[#EDEDEA] px-3 text-[13px] font-semibold text-[#5E6067] sm:mt-auto sm:h-9.5 sm:rounded sm:text-xs"
        >
          Unavailable
        </button>
      )}
    </article>
  );
}
