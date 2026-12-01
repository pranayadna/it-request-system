"use client";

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
import RequestDetailsCard from "@/components/my-request/RequestDetailsCard";
import SuccessIcon from "@/components/icon/CheckmarkIcon";
import { useState } from "react";

const requestDetails = {
  id: 5,
  status: "FULFILLED",
  justification: "Try do another request with different item",
  createdAt: "2026-11-05T14:17:30.572Z",
  updatedAt: "2026-11-05T15:13:18.392Z",
  employeeId: 1,
  itemId: 1,
  item: {
    id: 1,
    name: "MacBook Air 15",
    category: "Laptop",
    totalStock: 5,
    availableStock: 5,
    status: "IN_STOCK",
    createdAt: "2026-10-29T14:53:21.828Z",
    updatedAt: "2026-11-19T10:21:24.374Z",
  },
  requestHistories: [
    {
      id: 3,
      oldStatus: "PENDING_MANAGER",
      newStatus: "APPROVED",
      comment: "test",
      createdAt: "2026-11-05T15:13:04.550Z",
      requestId: 5,
      changedById: 3,
    },
    {
      id: 4,
      oldStatus: "APPROVED",
      newStatus: "FULFILLED",
      comment: "Request fulfilled by IT Admin.",
      createdAt: "2026-11-05T15:13:18.406Z",
      requestId: 5,
      changedById: 3,
    },
  ],
};

export default function MyRequestClient({ requests }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  return (
    <div className="flex gap-6 px-6 mt-6">
      <div className="relative flex-1">
        <div className="bg-white border border-stone-200 rounded-xl absolute inset-0 h-fit p-4 rounded-lg scrollbar-thin [scrollbar-color:transparent_transparent] hover:[scrollbar-color:rgb(0_0_0/0.3)_transparent]">
          <Table className="border-separate border-spacing-y-2">
            <TableBody className=" ">
              {requests.map((request) => {
                console.log("request id:", request.id, typeof request.id);

                const Icon = getCategoryIcon(request.item.category);
                return (
                  // <TableRow key={item.id}>
                  //   <TableCell>{item.id}</TableCell>
                  //   <TableCell className="font-medium">{item.name}</TableCell>
                  //   <TableCell>{item.category}</TableCell>
                  //   <TableCell className="text-right">{item.stock}</TableCell>
                  // </TableRow>
                  <TableRow
                    key={request.id}
                    className="h-fit border-0 [&>td]:whitespace-nowrap [&>td:nth-child(2)]:w-full [&>td:nth-child(n+3)]:text-right [&>td]:border-y-[0.8px] [&>td]:border-blue-200 hover:[&>td]:border-blue-500 [&>td:first-child]:border-l-[0.8px] [&>td:first-child]:rounded-l-[8px] [&>td:last-child]:border-r-[0.8px] [&>td:last-child]:rounded-r-[8px]"
                    onClick={() => setSelectedRequest(request)}
                  >
                    <TableCell>
                      <div className="flex size-10 items-center justify-center rounded-lg bg-[#F1F2F4]">
                        <Icon />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      <p>{request.item.name}</p>
                      <p className="text-xs text-gray-600 font-medium">
                        REQ-{request.id} . {formatDate(request.createdAt)}
                      </p>
                    </TableCell>
                    <TableCell className="font-normal text-xs text-[#4A4C52]">
                      {STATUS_SHORT_MESSAGES[request.status](request)}
                    </TableCell>
                    <TableCell>
                      <Badge className={STATUS_CONFIG[request.status].badge}>
                        {STATUS_CONFIG[request.status].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}

              {/* {Array.from({ length: 4 }).map((_, index) => (
                  <TableRow
                    key={index}
                    className="h-fit border-0 bg-amber-200 [&>td]:border-y-[0.8px] [&>td]:border-blue-400 [&>td:first-child]:border-l-[0.8px] [&>td:first-child]:rounded-l-[8px] [&>td:last-child]:border-r-[0.8px] [&>td:last-child]:rounded-r-[8px]"
                  >
                    <TableCell>
                      <MonitorIcon />
                    </TableCell>
                    <TableCell className="font-medium">
                      <p>Dell UltraSharp 4K</p>
                      <p>REQ-1 . 3 Okt 2026</p>
                    </TableCell>
                    <TableCell>IT is preparing it</TableCell>
                    <TableCell className="text-right">
                      <Badge>Pending</Badge>
                    </TableCell>
                  </TableRow>
                ))} */}
            </TableBody>
          </Table>
        </div>
      </div>

      <aside className="w-85 shrink-0">
        {/* <ActiveRequestsCard requests={requests} /> */}
        {/* <RequestDetailsCard /> */}
        {selectedRequest && <RequestDetailsCard request={selectedRequest} />}
      </aside>
    </div>
  );
}
