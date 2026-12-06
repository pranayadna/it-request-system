"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import CategoryIcon from "@/components/icon/CategoryIcon";
import StatusBadge from "@/components/request/StatusBadge";
import RequestDetailsBody from "@/components/request/RequestDetailsBody";
import RequestDetailsCard from "@/components/my-request/RequestDetailsCard";
import { formatDate, isOpenStatus } from "@/lib/utils";
import { getStatusSummary } from "@/lib/requestProgress";
import type { RequestWithHistory } from "@/lib/types";

type Filter = "all" | "open" | "closed";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "open", label: "Open" },
  { id: "closed", label: "Closed" },
];

const inFilter = (filter: Filter, r: RequestWithHistory) =>
  filter === "all" || (filter === "open") === isOpenStatus(r.status);

export default function MyRequestClient({
  requests,
}: {
  requests: RequestWithHistory[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  // Desktop: the row shown in the side panel
  const [selectedId, setSelectedId] = useState<number | null>(null);
  // Mobile: the card that is expanded (first open request by default)
  const [expandedId, setExpandedId] = useState<number | null>(
    () => requests.find((r) => isOpenStatus(r.status))?.id ?? null,
  );

  const list = requests.filter((r) => inFilter(filter, r));
  const selected = list.find((r) => r.id === selectedId) ?? list[0] ?? null;

  if (requests.length === 0) {
    return (
      <div className="mx-4 flex flex-col items-center gap-3 rounded-xl border border-[#E3E3DF] bg-white p-8 text-center lg:mx-6">
        <p className="text-sm font-semibold text-[#17181C]">No requests yet</p>
        <p className="text-[13px] text-[#55575E]">
          Pick something from the catalog and it will show up here.
        </p>
        <Link
          href="/catalog"
          className="flex h-11 items-center rounded-md bg-[#2B4BB9] px-4 text-sm font-semibold text-white hover:bg-[#1E3690]"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const tabs = FILTERS.map((f) => ({
    ...f,
    count: requests.filter((r) => inFilter(f.id, r)).length,
  }));

  return (
    <div className="flex flex-col gap-6 px-4 lg:mt-5.5 lg:flex-row lg:items-start lg:px-6">
      {/* ── Phones / tablets ───────────────────────────── */}
      <div className="lg:hidden">
        <div
          role="tablist"
          aria-label="Filter requests"
          className="mb-3.5 grid grid-cols-3 gap-1 rounded-[10px] bg-[#E6E6E2] p-1"
        >
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(t.id)}
                className={`h-10 cursor-pointer rounded-[7px] text-[13px] text-[#17181C] ${
                  active ? "bg-white font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "font-medium"
                }`}
              >
                {t.label}{" "}
                <span className="text-[11px] font-medium text-[#55575E]">{t.count}</span>
              </button>
            );
          })}
        </div>

        <ul className="flex flex-col gap-2.5">
          {list.map((r) => {
            const expanded = expandedId === r.id;
            const panelId = `request-panel-${r.id}`;
            return (
              <li
                key={r.id}
                className="overflow-hidden rounded-xl border border-[#E3E3DF] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? null : r.id)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer flex-col gap-2 p-3.5 text-left"
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#4A4C52]">
                      REQ-{r.id} · {formatDate(r.createdAt)}
                    </span>
                    <StatusBadge status={r.status} />
                  </span>
                  <span className="text-[15px] font-semibold text-[#17181C]">
                    {r.item.name}
                  </span>
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs text-[#4A4C52]">{getStatusSummary(r)}</span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#2B4BB9]">
                      {expanded ? "Hide" : "Details"}
                      {expanded ? (
                        <ChevronUp className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        <ChevronDown className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                      )}
                    </span>
                  </span>
                </button>
                {expanded && (
                  <div id={panelId} className="border-t border-[#ECECE8] p-3.5">
                    <RequestDetailsBody request={r} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {list.length === 0 && (
          <p className="py-6 text-center text-[13px] text-[#55575E]">No requests here yet.</p>
        )}
      </div>

      {/* ── Desktop ────────────────────────────────────── */}
      <section className="hidden min-w-0 flex-1 rounded-[10px] border border-[#E3E3DF] bg-white p-4 lg:block">
        <div role="tablist" aria-label="Filter requests" className="mb-3 flex flex-wrap gap-1.5">
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(t.id)}
                className={`flex h-9 cursor-pointer items-center gap-2 rounded-md border px-3.5 text-xs font-medium ${
                  active
                    ? "border-[#17181C] bg-[#17181C] text-white"
                    : "border-[#DEDED9] bg-white text-[#17181C] hover:border-[#B5B7BD]"
                }`}
              >
                {t.label}
                <span className={`font-mono text-[10px] ${active ? "text-[#C9CBD1]" : "text-[#6B6D74]"}`}>
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2">
          {list.map((r) => {
            const isSelected = selected?.id === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-center gap-3.5 rounded-lg border bg-white p-3 text-left transition-colors ${
                  isSelected
                    ? "border-[#2B4BB9] bg-[#F7F9FE] ring-1 ring-[#2B4BB9]"
                    : "border-[#E3E3DF] hover:border-[#B5B7BD]"
                }`}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-[#F1F1EF] text-[#55575E]">
                  <CategoryIcon category={r.item.category} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.75">
                  <span className="truncate text-sm font-semibold text-[#17181C]">
                    {r.item.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#55575E]">
                    REQ-{r.id} · {formatDate(r.createdAt)}
                  </span>
                </span>
                <span className="max-w-55 shrink-0 text-right text-xs text-[#4A4C52]">
                  {getStatusSummary(r)}
                </span>
                <StatusBadge status={r.status} />
                <ChevronRight className="size-3.5 shrink-0 text-[#8A8C93]" aria-hidden="true" />
              </button>
            );
          })}
          {list.length === 0 && (
            <p className="py-6 text-center text-[13px] text-[#55575E]">No requests here yet.</p>
          )}
        </div>
      </section>

      <aside className="sticky top-6 hidden w-100 shrink-0 lg:block">
        {selected && <RequestDetailsCard request={selected} />}
      </aside>
    </div>
  );
}
