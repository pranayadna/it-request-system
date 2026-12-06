import StatusBadge from "@/components/request/StatusBadge";
import RequestDetailsBody from "@/components/request/RequestDetailsBody";
import { formatDate } from "@/lib/utils";
import type { RequestWithHistory } from "@/lib/types";

// Desktop side panel on My requests
export default function RequestDetailsCard({ request }: { request: RequestWithHistory }) {
  return (
    <div className="flex flex-col gap-4 rounded-[10px] border border-[#E3E3DF] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-[#4A4C52]">
            REQ-{request.id} · Submitted {formatDate(request.createdAt)}
          </p>
          <h2 className="mt-1 text-lg leading-tight font-bold text-[#17181C]">
            {request.item.name}
          </h2>
          <p className="mt-0.5 text-xs text-[#55575E]">{request.item.category}</p>
        </div>
        <StatusBadge status={request.status} />
      </div>
      <div className="border-t border-[#ECECE8] pt-4">
        <RequestDetailsBody request={request} />
      </div>
    </div>
  );
}
