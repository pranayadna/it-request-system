import Link from "next/link";
import RequestTimeline from "./RequestTimeline";
import {
  getProgressSteps,
  getStatusNote,
  type NoteTone,
} from "@/lib/requestProgress";
import type { RequestWithHistory } from "@/lib/types";

const NOTE_STYLE: Record<NoteTone, { bg: string; fg: string }> = {
  blue: { bg: "bg-[#EEF2FC]", fg: "text-[#22367E]" },
  orange: { bg: "bg-[#FDF1E6]", fg: "text-[#873A10]" },
  green: { bg: "bg-[#E9F5EC]", fg: "text-[#1C5531]" },
  red: { bg: "bg-[#FBEAEA]", fg: "text-[#7A1A1A]" },
};

// Progress, reason, status note and next action for one request.
// Shared by the desktop side panel and the mobile expanding card.
export default function RequestDetailsBody({ request }: { request: RequestWithHistory }) {
  const note = getStatusNote(request);
  const style = NOTE_STYLE[note.tone];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="mb-3 text-[13px] font-semibold text-[#17181C]">Progress</h3>
        <RequestTimeline steps={getProgressSteps(request)} />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-xs font-semibold text-[#34363D]">Your reason</h3>
        <p className="text-[13px] leading-normal break-words text-[#17181C]">
          {request.justification}
        </p>
      </div>

      <div className={`flex flex-col gap-1 rounded-lg p-3 ${style.bg}`}>
        <span className={`text-xs font-semibold ${style.fg}`}>{note.title}</span>
        <span className="text-[13px] leading-normal text-[#17181C]">{note.text}</span>
      </div>

      {request.status === "REJECTED" && (
        <Link
          href="/catalog"
          className="flex h-11 items-center justify-center rounded-md bg-[#2B4BB9] px-3.5 text-sm font-semibold text-white hover:bg-[#1E3690] lg:h-9.5 lg:self-start lg:text-xs"
        >
          Request a different item
        </Link>
      )}
    </div>
  );
}
