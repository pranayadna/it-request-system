"use client";

import type { RequestWithItem } from "@/lib/types";

export function EmployeeRequests({ requests }: { requests: RequestWithItem[] }) {
  return (
    <div className="flex-1 min-w-0 rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900">My Requests</h2>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
          {requests.length}
        </span>
      </div>

      {requests.length === 0 ? (
        <p className="px-6 py-10 text-center text-sm text-gray-500">
          You haven&apos;t made any requests yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-6 py-3 font-medium">Item</th>
                <th className="px-6 py-3 font-medium">Justification</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium whitespace-nowrap">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {requests.map((req) => (
                <tr key={req.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {req.item.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <p className="max-w-xs truncate" title={req.justification}>
                      {req.justification}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(req.status)}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {formatStatus(req.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                    {new Date(req.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function formatStatus(status: string) {
  const s = status.replace(/_/g, " ").toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function getStatusColor(status: string) {
  switch (status) {
    case "PENDING_MANAGER":
      return "bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20";
    case "APPROVED":
      return "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20";
    case "FULFILLED":
      return "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20";
    case "REJECTED":
      return "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20";
    default:
      return "bg-gray-50 text-gray-700 ring-1 ring-inset ring-gray-500/20";
    //  text-red-800";
    // default:
    //   return "bg-gray-100 text-gray-800";
  }
}
// 0";
//     default:
//       return "bg-gray-100 text-gray-800";
//   }
// }
