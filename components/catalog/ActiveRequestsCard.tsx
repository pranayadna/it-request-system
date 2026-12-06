import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ActiveRequest from "./ActiveRequest";
import { isOpenStatus } from "@/lib/utils";
import type { RequestWithHistory } from "@/lib/types";

interface ActiveRequestsCardProps {
  requests: RequestWithHistory[];
}

const MAX_OPEN = 3;
const MAX_CLOSED = 2;

export default function ActiveRequestsCard({ requests }: ActiveRequestsCardProps) {
  const open = requests.filter((r) => isOpenStatus(r.status));
  const closed = requests.filter((r) => !isOpenStatus(r.status));

  return (
    <div className="flex flex-col gap-2.5 rounded-[10px] border border-[#E3E3DF] bg-white p-5">
      <div className="mb-1 flex items-baseline justify-between">
        <h2 className="text-[15px] font-semibold text-[#17181C]">My requests</h2>
        <span className="font-mono text-[10px] text-[#55575E]">
          {open.length} open · {closed.length} closed
        </span>
      </div>

      {requests.length === 0 && (
        <p className="text-xs leading-normal text-[#55575E]">
          You haven&apos;t requested anything yet.
        </p>
      )}

      {open.length > 0 && (
        <>
          <p className="font-mono text-[9px] tracking-[0.1em] text-[#55575E]">
            IN PROGRESS · {open.length}
          </p>
          {open.slice(0, MAX_OPEN).map((r) => (
            <ActiveRequest key={r.id} request={r} />
          ))}
          {open.length > MAX_OPEN && (
            <Link href="/my-requests" className="text-[11px] font-semibold text-[#2B4BB9]">
              + {open.length - MAX_OPEN} more in progress
            </Link>
          )}
        </>
      )}

      {closed.length > 0 && (
        <>
          <p className="mt-1.5 border-t border-[#ECECE8] pt-3 font-mono text-[9px] tracking-[0.1em] text-[#55575E]">
            RECENTLY CLOSED · LATEST {Math.min(closed.length, MAX_CLOSED)}
          </p>
          {closed.slice(0, MAX_CLOSED).map((r) => (
            <ActiveRequest key={r.id} request={r} />
          ))}
        </>
      )}

      {requests.length > 0 && (
        <Link
          href="/my-requests"
          className="mt-1 flex items-center justify-center gap-1.5 border-t border-[#ECECE8] pt-3 text-xs font-semibold text-[#2B4BB9] hover:text-[#1E3690]"
        >
          See all {requests.length} requests in My requests
          <ChevronRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
