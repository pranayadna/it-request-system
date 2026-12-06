import type { RequestWithHistory } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export type StepKind = "done" | "fulfilled" | "current" | "rejected" | "upcoming";

export interface ProgressStep {
  label: string;
  when: string;
  kind: StepKind;
}

export type NoteTone = "blue" | "orange" | "green" | "red";

export interface StatusNote {
  tone: NoteTone;
  title: string;
  text: string;
}

const historyFor = (request: RequestWithHistory, status: string) =>
  request.requestHistories.find((h) => h.newStatus === status);

export const assetTag = (request: RequestWithHistory) =>
  `KD-${request.id}${request.item.id}`;

// Submitted → Manager approval → Handed over, matching the Kit Desk design
export function getProgressSteps(request: RequestWithHistory): ProgressStep[] {
  const submitted: ProgressStep = {
    label: "Submitted",
    when: formatDate(request.createdAt),
    kind: "done",
  };
  const approved = historyFor(request, "APPROVED");
  const rejected = historyFor(request, "REJECTED");
  const fulfilled = historyFor(request, "FULFILLED");

  switch (request.status) {
    case "PENDING_MANAGER":
      return [
        submitted,
        { label: "Manager approval", when: "Waiting for review", kind: "current" },
        { label: "Handed over", when: "Not yet", kind: "upcoming" },
      ];
    case "APPROVED":
      return [
        submitted,
        {
          label: "Manager approval",
          when: approved ? `Approved ${formatDate(approved.createdAt)}` : "Approved",
          kind: "done",
        },
        { label: "Handed over", when: "IT is preparing it", kind: "current" },
      ];
    case "FULFILLED":
      return [
        submitted,
        {
          label: "Manager approval",
          when: approved ? `Approved ${formatDate(approved.createdAt)}` : "Approved",
          kind: "done",
        },
        {
          label: "Handed over",
          when: `${fulfilled ? formatDate(fulfilled.createdAt) : formatDate(request.updatedAt)} · ${assetTag(request)}`,
          kind: "fulfilled",
        },
      ];
    case "REJECTED":
      return [
        submitted,
        {
          label: "Manager approval",
          when: rejected ? `Rejected ${formatDate(rejected.createdAt)}` : "Rejected",
          kind: "rejected",
        },
        { label: "Handed over", when: "Skipped", kind: "upcoming" },
      ];
  }
}

export function getStatusNote(request: RequestWithHistory): StatusNote {
  switch (request.status) {
    case "PENDING_MANAGER":
      return {
        tone: "orange",
        title: "Waiting for approval",
        text: "Your manager has been notified. We'll let you know when they review it.",
      };
    case "APPROVED": {
      const approved = historyFor(request, "APPROVED");
      return {
        tone: "blue",
        title: "From IT",
        text: `Your manager approved this${approved ? ` on ${formatDate(approved.createdAt)}` : ""}. IT is preparing it for pickup at the IT desk.`,
      };
    }
    case "FULFILLED": {
      const fulfilled = historyFor(request, "FULFILLED");
      return {
        tone: "green",
        title: "Handed over",
        text: `Picked up from the IT desk${fulfilled ? ` on ${formatDate(fulfilled.createdAt)}` : ""}. Asset tag ${assetTag(request)}.`,
      };
    }
    case "REJECTED": {
      const rejected = historyFor(request, "REJECTED");
      return {
        tone: "red",
        title: "Reason from your manager",
        text: rejected?.comment || "No reason was given.",
      };
    }
  }
}

// One-line summary for list rows
export function getStatusSummary(request: RequestWithHistory): string {
  switch (request.status) {
    case "PENDING_MANAGER":
      return "Waiting for your manager";
    case "APPROVED":
      return "IT is preparing it";
    case "REJECTED":
      return "Not approved";
    case "FULFILLED": {
      const fulfilled = historyFor(request, "FULFILLED");
      return `Picked up ${formatDate(fulfilled?.createdAt ?? request.updatedAt)}`;
    }
  }
}
