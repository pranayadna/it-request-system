import { Badge } from "../ui/badge";
import RejectedIcon from "../icon/RejectedIcon";
import { Prisma } from "@/app/generated/prisma/client";

type RequestWithItem = Prisma.RequestGetPayload<{ include: { item: true } }>;

interface ActiveRequestProps {
  request: RequestWithItem;
  label: string;
  badge: string;
  message: (request: RequestWithItem) => string;
}

const formatDate = (date: Date | string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function ActiveRequest({
  request,
  label,
  badge,
  message,
}: ActiveRequestProps) {
  return (
    <div key={request.id} className="border border-stone-200 rounded-xl p-4">
      <div className="flex justify-between">
        <div className="">
          <h3 className="font-medium text-sm text-gray-900">
            {request.item.name}
          </h3>
          <p className="text-xs text-gray-600 font-medium">
            REQ-{request.id} . {formatDate(request.createdAt)}
          </p>
        </div>
        <Badge className={`${badge}`}>{label}</Badge>
      </div>

      <div className="flex items-center gap-2 my-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-700"></div>
          <p className="text-xs font-medium text-gray-900">Submitted</p>
        </div>
        <div className="bg-stone-800 w-2 h-0.5 shrink-0"></div>
        <div className="flex items-center gap-1.5">
          {request.status === "REJECTED" ? (
            <>
              <RejectedIcon />
              <p className="text-xs font-medium text-[#8E1F1F]">Rejected</p>
            </>
          ) : request.status === "APPROVED" ||
            request.status === "FULFILLED" ? (
            <>
              <div className="w-2.5 h-2.5 rounded-full bg-blue-700"></div>
              <p className="text-xs font-medium text-gray-600">Approved</p>
            </>
          ) : (
            <>
              <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
              <p className="text-xs font-medium text-gray-600">Approved</p>
            </>
          )}
        </div>
        <div className="bg-stone-800 w-2 h-0.5 shrink-0"></div>
        <div className="flex items-center gap-1.5">
          {request.status === "FULFILLED" ? (
            <>
              <div className="w-2.5 h-2.5 rounded-full bg-[#1E7A42]"></div>
              <p className="text-xs font-medium text-[#17181C]">Fullfilled</p>
            </>
          ) : request.status === "APPROVED" ||
            request.status === "PENDING_MANAGER" ? (
            <>
              <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
              <p className="text-xs font-medium text-gray-600">Fullfilled</p>
            </>
          ) : (
            <>
              <div className="w-2.5 h-2.5 rounded-full border border-gray-700"></div>
              <p className="text-xs font-medium line-through text-gray-600">
                Fullfilled
              </p>
            </>
          )}
        </div>
      </div>
      <p className="text-sm text-gray-600">{message(request)}</p>
    </div>
  );
}
