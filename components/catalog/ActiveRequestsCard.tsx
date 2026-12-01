import ActiveRequest from "./ActiveRequest";
import {
  STATUS_CONFIG,
  STATUS_MESSAGES,
  type StatusMessages,
} from "@/lib/utils";
import type { RequestWithItem } from "@/lib/types";

interface ActiveRequestsCardProps {
  requests: RequestWithItem[];
  // Override the message for specific statuses; the rest use the defaults
  messages?: Partial<StatusMessages>;
}

export default function ActiveRequestsCard({
  requests,
  messages,
}: ActiveRequestsCardProps) {
  const statusOpen = requests.filter(
    (request) =>
      request.status === "PENDING_MANAGER" || request.status === "APPROVED",
  ).length;
  const statusClosed = requests.filter(
    (request) =>
      request.status === "REJECTED" || request.status === "FULFILLED",
  ).length;

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5.5">
      <div className="flex justify-between items-center mb-3.5">
        <h2 className="text-base leading-snug font-medium text-gray-900">
          My active requests
        </h2>
        <div className="flex flex-row gap-2">
          <p className="text-xs text-gray-600 font-medium">{statusOpen} open</p>
          <p className="relative -top-1 text-xs text-gray-600 font-medium">.</p>
          <p className="text-xs text-gray-600 font-medium">
            {statusClosed} closed
          </p>
        </div>
      </div>

      <div className="max-h-100 overflow-y-auto space-y-3 pr-2 scrollbar-thin [scrollbar-color:transparent_transparent] hover:[scrollbar-color:rgb(0_0_0/0.3)_transparent]">
        {/* Broken down into new component */}
        {requests.map((request) => {
          const { label, badge } = STATUS_CONFIG[request.status];
          const message =
            messages?.[request.status] ?? STATUS_MESSAGES[request.status];

          return (
            <ActiveRequest
              key={request.id}
              request={request}
              label={label}
              badge={badge}
              message={message}
            />
          );
        })}
      </div>
    </div>
  );
}
