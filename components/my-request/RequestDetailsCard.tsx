import { RequestStatus } from "@/app/generated/prisma/enums";
import PageTitle from "@/components/layout/PageTitle";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { getRequests, getRequestsTotal } from "@/lib/data/employee";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ActiveRequestsCard from "@/components/catalog/ActiveRequestsCard";
import MonitorIcon from "@/components/icon/MonitorIcon";
import { Badge } from "@/components/ui/badge";
import {
  formatDate,
  getCategoryIcon,
  STATUS_CONFIG,
  STATUS_SHORT_MESSAGES,
} from "@/lib/utils";
import SuccessIcon from "@/components/icon/CheckmarkIcon";
import { request } from "http";
import InProgressIcon from "../icon/InProgressIcon";
import CheckmarkIcon from "@/components/icon/CheckmarkIcon";
import NoStatusIcon from "../icon/NoStatusIcon";
import RejectedIcon from "../icon/RejectedIcon";
import RejectedCircleIcon from "../icon/RejectedCircleIcon";

// interface ActiveRequestsCardProps {
//   requests: RequestWithItem[];
//   // Override the message for specific statuses; the rest use the defaults
//   messages?: Partial<StatusMessages>;
// }

export default function RequestDetailsCard({ request }) {
  //   const statusOpen = requests.filter(
  //     (request) =>
  //       request.status === "PENDING_MANAGER" || request.status === "APPROVED",
  //   ).length;
  //   const statusClosed = requests.filter(
  //     (request) =>
  //       request.status === "REJECTED" || request.status === "FULFILLED",
  //   ).length;
  const { label, badge } = STATUS_CONFIG[request.status];

  console.log("request history:", request);

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5.5">
      {/* <h1>Request Details</h1> */}
      <div className="flex justify-between items-center mb-3.5">
        {/* <div className="flex"> */}
        <div className="">
          <p className="text-xs text-gray-600 font-normal">
            REQ-{request.id} . {formatDate(request.createdAt)}
          </p>
          <h2 className="text-base leading-snug font-bold text-gray-900">
            {request.item.name}
          </h2>
        </div>
        <Badge className={badge}>{label}</Badge>
      </div>

      <hr className="border border-stone-200 my-4" />
      <div className="space-y-3">
        <h2 className="text-xs font-semibold text-gray-900">Progress</h2>

        <div className="flex flex-col gap-px">
          {/* {Array.from({ length: 4 }).map((_, index) => ( */}
          {/* <div key={index} className="flex gap-3">
              <div className="flex gap-1 flex-col items-center">
                <SuccessIcon />
                <div className="w-[2.5px] h-6 bg-[#2B4BB9]" />
              </div>
              <div className="pb-3.5">
                <p className="font-semibold text-sm text-gray-900">Submitted</p>
                <p className="text-xs text-gray-600 font-normal">3 Okt 2026</p>
              </div>
            </div> */}
          {/* ))} */}
          <div className="flex gap-3">
            <div className="flex gap-1 flex-col items-center">
              <CheckmarkIcon fill="#2B4BB9" />
              <div className="w-[2.5px] h-6 bg-[#2B4BB9]" />
            </div>
            <div className="pb-3.5">
              <p className="font-semibold text-sm text-gray-900">Submitted</p>
              <p className="text-xs text-gray-600 font-normal">
                {formatDate(request.createdAt)}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex gap-1 flex-col items-center">
              {request.status === "APPROVED" ||
              request.status === "FULFILLED" ? (
                <>
                  <CheckmarkIcon fill="#2B4BB9" />
                  <div className="w-[2.5px] h-6 bg-[#2B4BB9]" />
                </>
              ) : request.status === "REJECTED" ? (
                <>
                  <RejectedCircleIcon />
                  <div className="w-[2.5px] h-6 bg-[#ECECE8]" />
                </>
              ) : (
                <>
                  <InProgressIcon />
                  <div className="w-[2.5px] h-6 bg-[#ECECE8]" />
                </>
              )}
            </div>
            <div className="pb-3.5">
              <p className="font-semibold text-sm text-gray-900">
                Manager approval
              </p>
              {request.status === "APPROVED" ||
              request.status === "FULFILLED" ? (
                <p className="text-xs text-gray-600 font-normal">
                  Approved {formatDate(request.requestHistories[0]?.createdAt)}
                </p>
              ) : request.status === "REJECTED" ? (
                <p className="text-xs text-gray-600 font-normal">
                  Rejected {formatDate(request.requestHistories[0]?.createdAt)}
                </p>
              ) : (
                <p className="text-xs text-gray-600 font-normal">
                  Waiting for review
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex gap-1 flex-col items-center">
              {request.status === "FULFILLED" ? (
                <CheckmarkIcon fill="#1E7A42" />
              ) : request.status === "APPROVED" ? (
                <InProgressIcon />
              ) : (
                <NoStatusIcon />
              )}
              {/* <div className="w-[2.5px] h-6 bg-[#2B4BB9]" /> */}
            </div>
            <div className="pb-3.5">
              <p
                className={`font-semibold text-sm text-gray-900 ${request.status === "PENDING_MANAGER" || (request.status === "REJECTED" && "opacity-70")}`}
              >
                Handed over
              </p>
              {request.status === "FULFILLED" ? (
                <p className="text-xs text-gray-600 font-normal">
                  {`${formatDate(request.requestHistories[1]?.createdAt)}`} .{" "}
                  {`KD-${request.id}${request.item.id}`}
                </p>
              ) : request.status === "APPROVED" ? (
                <p className="text-xs text-gray-600 font-normal">
                  IT is preparing it
                </p>
              ) : request.status === "REJECTED" ? (
                <p className="text-xs text-gray-600 opacity-70 font-normal">
                  Skipped
                </p>
              ) : (
                <p className="text-xs text-gray-600 opacity-70 font-normal">
                  Not yet
                </p>
              )}
            </div>
          </div>
          {/* <div className="flex gap-3">
            <div className="flex gap-1 flex-col items-center">
              <SuccessIcon />
              <div className="w-[2.5px] h-6 bg-[#2B4BB9]" />
            </div>
            <div className="pb-3.5">
              <p className="font-semibold text-sm text-gray-900">Submitted</p>
              <p className="text-xs text-gray-600 font-normal">3 Okt 2026</p>
            </div>
          </div> */}
        </div>
      </div>

      {/* <div className="max-h-100 overflow-y-auto space-y-3 pr-2 scrollbar-thin [scrollbar-color:transparent_transparent] hover:[scrollbar-color:rgb(0_0_0/0.3)_transparent]">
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
      </div> */}
    </div>
  );
}
