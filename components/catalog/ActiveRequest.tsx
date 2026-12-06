import Link from "next/link";
import { X } from "lucide-react";
import StatusBadge from "@/components/request/StatusBadge";
import { formatDate } from "@/lib/utils";
import { getStatusNote } from "@/lib/requestProgress";
import type { RequestWithHistory } from "@/lib/types";

type DotState = "done" | "fulfilled" | "todo" | "rejected" | "skipped";

function Step({ label, state }: { label: string; state: DotState }) {
  return (
    <span className="flex items-center gap-1.5">
      {state === "rejected" ? (
        <X className="size-2.5 text-[#B42318]" strokeWidth={4} aria-hidden="true" />
      ) : (
        <span
          className={`rounded-full ${
            state === "done"
              ? "size-2 bg-[#2B4BB9]"
              : state === "fulfilled"
                ? "size-2 bg-[#1E7A42]"
                : state === "skipped"
                  ? "size-1.75 border border-[#C9CBD1]"
                  : "size-1.75 border border-[#8A8C93]"
          }`}
        />
      )}
      <span
        className={
          state === "rejected"
            ? "font-semibold text-[#8E1F1F]"
            : state === "skipped"
              ? "text-[#6B6D74] line-through"
              : state === "todo"
                ? "text-[#55575E]"
                : "font-semibold text-[#17181C]"
        }
      >
        {label}
      </span>
    </span>
  );
}

const Line = () => <span className="h-px flex-1 bg-[#DEDED9]" />;

// Compact request card for the catalog side panel
export default function ActiveRequest({ request }: { request: RequestWithHistory }) {
  const { status } = request;
  const approval: DotState =
    status === "REJECTED" ? "rejected" : status === "PENDING_MANAGER" ? "todo" : "done";
  const handover: DotState =
    status === "FULFILLED" ? "fulfilled" : status === "REJECTED" ? "skipped" : "todo";
  const note = getStatusNote(request);

  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-[#E3E3DF] p-3">
      <div className="flex justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-xs font-semibold text-[#17181C]">{request.item.name}</h3>
          <p className="mt-0.5 font-mono text-[10px] text-[#55575E]">
            REQ-{request.id} · {formatDate(request.createdAt)}
          </p>
        </div>
        <span className="self-start [&>span]:px-2.25 [&>span]:text-[10px]">
          <StatusBadge status={status} />
        </span>
      </div>

      <div className="flex items-center gap-1.5 text-[10px]">
        <Step label="Submitted" state="done" />
        <Line />
        <Step label={status === "REJECTED" ? "Rejected" : "Approved"} state={approval} />
        <Line />
        <Step label="Fulfilled" state={handover} />
      </div>

      {status === "REJECTED" ? (
        <>
          <div className="flex flex-col gap-0.75 rounded-md bg-[#FBEAEA] px-2.5 py-2">
            <span className="text-[10px] font-semibold text-[#7A1A1A]">{note.title}</span>
            <span className="text-[11px] leading-snug text-[#5C1414]">{note.text}</span>
          </div>
          <Link
            href="/catalog"
            className="self-start text-[11px] font-semibold text-[#2B4BB9] underline"
          >
            Request a different item
          </Link>
        </>
      ) : (
        <p className="text-[11px] leading-normal text-[#4A4C52]">{note.text}</p>
      )}
    </div>
  );
}
