"use client";

import { ApprovalForm } from "./ApprovalForm";

import { useState } from "react";

export function ApprovalTable({ approvalRequests }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Derive from fresh props so the form sees the updated status after revalidatePath
  const selectedRequest =
    approvalRequests.find((r) => r.id === selectedId) ??
    // List is sorted newest-first, so this is the newest pending request
    approvalRequests.find((r) => r.status === "PENDING_MANAGER") ??
    approvalRequests[0];

  // console.log("newest request:", approvalRequests[0]);

  // const approveColumns = [
  //   {
  //     header: "Request",
  //     accessor: "employee.name",
  //   },
  //   {
  //     header: "Requester",
  //     accessor: "item.name",
  //   },
  //   {
  //     header: "Status",
  //     accessor: "status",
  //   },
  //   {
  //     header: "Action",
  //     render: (item) => (
  //       <>
  //         <button
  //           onClick={() => {
  //             setIsOpen(true);
  //             setSelectedId(request.id);
  //           }}
  //           className={`rounded-2xl px-3 py-1 text-sm bg-white border-2 font-semibold`}
  //         >
  //           Reject
  //         </button>
  //         <button
  //           onClick={() => {
  //             setIsOpen(true);
  //             setSelectedId(request.id);
  //           }}
  //           className={`rounded-2xl px-3 py-1 text-sm bg-white border-2 font-semibold`}
  //         >
  //           Details
  //         </button>
  //       </>
  //     ),
  //   },
  // ];

  return (
    <>
      <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Request
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Requester
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">Item</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Status
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {approvalRequests.map((request) => (
            <tr key={request.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{request.id}</td>
              <td className="border border-gray-300 px-4 py-2">
                {request.employee.name}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {request.item.name}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {request.status}
              </td>
              <td className="flex flex-row-reverse gap-2 border border-gray-300 px-4 py-2">
                {request.status === "PENDING_MANAGER" && (
                  <>
                    <button
                      onClick={() => {
                        setIsOpen(true);
                        setSelectedId(request.id);
                      }}
                      className={`rounded-2xl px-3 py-1 text-sm bg-[#2B4BB9] text-white font-semibold`}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setIsOpen(true);
                        setSelectedId(request.id);
                      }}
                      className={`rounded-2xl px-3 py-1 text-sm bg-white border-2 font-semibold`}
                    >
                      Reject
                    </button>
                  </>
                )}
                <div className="flex items-center gap-2">
                  {request.status === "APPROVED" && <p>Waiting for IT</p>}
                  <button
                    onClick={() => {
                      setIsOpen(true);
                      setSelectedId(request.id);
                    }}
                    className={`rounded-2xl px-3 py-1 text-sm bg-white border-2 font-semibold`}
                  >
                    Details
                  </button>
                </div>
              </td>
              {/*  <td className="border border-gray-300 px-4 py-2">
                            {new Date(req.createdAt).toLocaleDateString()}
                          </td>
                          <td className="border border-gray-300 px-4 py-2">
                            <Link
                              href={`/requests/${req.id}`}
                              className="text-blue-600 hover:underline"
                            >
                              {req.item.name}
                            </Link>
                          </td>*/}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex items-start gap-6">
        {/* {isOpen && <RequestForm selectedItem={selectedItem} />} */}

        <ApprovalForm key={selectedRequest.id} request={selectedRequest} />
      </div>
    </>
  );
}
