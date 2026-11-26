import { Prisma } from "@/app/generated/prisma/client";
import { RequestStatus } from "@/app/generated/prisma/client";
import ActiveRequest from "./ActiveRequest";

type RequestWithItem = Prisma.RequestGetPayload<{ include: { item: true } }>;

interface ActiveRequestsCardProps {
  requests: RequestWithItem[];
}

const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const STATUS_CONFIG: Record<
  RequestStatus,
  {
    label: string;
    badge: string;
    message: (request: RequestWithItem) => string;
  }
> = {
  PENDING_MANAGER: {
    label: "Pending",
    badge: "bg-orange-100 text-orange-900",
    message: () => "Waiting for manager approval.",
  },
  APPROVED: {
    label: "Approved",
    badge: "bg-blue-100 text-blue-900",
    message: () => "Approved by your manager. IT is preparing it for pickup.",
  },
  REJECTED: {
    label: "Rejected",
    badge: "bg-red-100 text-red-900",
    message(r) {
      return r.justification;
    },
  },
  FULFILLED: {
    label: "Fulfilled",
    badge: "bg-green-100 text-green-900",
    message: (r) =>
      `Picked up from the IT desk on ${formatDate(r.createdAt)}. Asset tag KD-${r.id}${r.item.id}.`,
  },
};

export default function ActiveRequestsCard({
  requests,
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

      <div className="max-h-100 overflow-y-auto space-y-3 pr-2">
        {/* Broken down into new component */}
        {requests.map((request) => {
          const { label, badge, message } = STATUS_CONFIG[request.status];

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
