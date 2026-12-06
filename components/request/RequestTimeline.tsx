import { Check, X } from "lucide-react";
import type { ProgressStep } from "@/lib/requestProgress";

function Marker({ kind }: { kind: ProgressStep["kind"] }) {
  switch (kind) {
    case "done":
    case "fulfilled":
      return (
        <span
          className={`flex size-4.5 items-center justify-center rounded-full text-white ${kind === "fulfilled" ? "bg-[#1E7A42]" : "bg-[#2B4BB9]"}`}
        >
          <Check className="size-2.5" strokeWidth={3.5} aria-hidden="true" />
        </span>
      );
    case "current":
      return (
        <span className="flex size-4.5 items-center justify-center rounded-full border-2 border-[#2B4BB9] bg-white">
          <span className="size-1.5 rounded-full bg-[#2B4BB9]" />
        </span>
      );
    case "rejected":
      return (
        <span className="flex size-4.5 items-center justify-center rounded-full bg-[#B42318] text-white">
          <X className="size-2.25" strokeWidth={4} aria-hidden="true" />
        </span>
      );
    default:
      return <span className="size-4.5 rounded-full border-[1.5px] border-[#C9CBD1] bg-white" />;
  }
}

const STATE_TEXT: Record<ProgressStep["kind"], string> = {
  done: "done",
  fulfilled: "done",
  current: "in progress",
  rejected: "rejected",
  upcoming: "not started",
};

export default function RequestTimeline({ steps }: { steps: ProgressStep[] }) {
  return (
    <ol className="m-0 list-none p-0">
      {steps.map((step, i) => {
        const next = steps[i + 1];
        const lineDone = step.kind === "done" && next && next.kind !== "upcoming";
        return (
          <li key={step.label} className="flex gap-3">
            <div className="flex w-4.5 shrink-0 flex-col items-center">
              <Marker kind={step.kind} />
              {next && (
                <span
                  className={`my-0.75 min-h-4.5 w-0.5 flex-1 ${lineDone ? "bg-[#2B4BB9]" : "bg-[#DEDED9]"}`}
                />
              )}
            </div>
            <div className="flex flex-col gap-0.5 pb-3">
              <span
                className={`text-[13px] font-semibold ${
                  step.kind === "upcoming"
                    ? "text-[#6B6D74]"
                    : step.kind === "rejected"
                      ? "text-[#8E1F1F]"
                      : "text-[#17181C]"
                }`}
              >
                {step.label}
                <span className="sr-only">, {STATE_TEXT[step.kind]}</span>
              </span>
              <span className="text-xs text-[#55575E]">{step.when}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
