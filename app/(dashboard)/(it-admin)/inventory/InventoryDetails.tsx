import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ITEM_STATUS_CONFIG, UNIT_STATUS_CONFIG } from "./inventoryStatus";
import type { InventoryItemWithUnits } from "@/lib/types";

// Side panel for the selected inventory item — same card style as ApprovalForm
export function InventoryDetails({ item }: { item: InventoryItemWithUnits }) {
  const status = ITEM_STATUS_CONFIG[item.status];
  const countBy = (s: string) =>
    item.units.filter((unit) => unit.status === s).length;

  const summary = [
    { label: "Available", value: `${item.availableStock} of ${item.totalStock}` },
    { label: "Assigned", value: countBy("ASSIGNED") },
    { label: "In repair", value: countBy("IN_REPAIR") },
    { label: "Retired", value: countBy("RETIRED") },
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5.5">
      <div className="flex justify-between items-center mb-3.5">
        <div>
          <p className="text-xs text-gray-600 font-normal">
            ITM-{item.id} . {item.category}
          </p>
          <h2 className="text-base leading-snug font-bold text-gray-900">
            {item.name}
          </h2>
        </div>
        {status && <Badge className={status.badge}>{status.label}</Badge>}
      </div>

      <hr className="border border-stone-200 my-4" />

      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-gray-900">Stock</h2>
        <dl className="grid grid-cols-2 gap-3">
          {summary.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-gray-600">{s.label}</dt>
              <dd className="text-sm font-semibold text-gray-900">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <hr className="border border-stone-200 my-4" />

      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-gray-900">
          Units{" "}
          <span className="text-gray-600 font-normal">
            ({item.units.length})
          </span>
        </h2>

        {item.units.length === 0 ? (
          <p className="text-sm text-gray-600">No units for this item.</p>
        ) : (
          <ul className="divide-y divide-stone-100 max-h-80 overflow-y-auto -mx-1 px-1">
            {item.units.map((unit) => {
              const unitStatus = UNIT_STATUS_CONFIG[unit.status];
              return (
                <li
                  key={unit.id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      UNIT-{unit.id}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {unit.assigned?.name ?? `Added ${formatDate(unit.createdAt)}`}
                    </p>
                  </div>
                  {unitStatus && (
                    <Badge className={unitStatus.badge}>
                      {unitStatus.label}
                    </Badge>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
