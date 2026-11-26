import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getRequestDetails } from "@/lib/actions/request";
import { notFound } from "next/navigation";

export default async function RequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session) redirect("/login");

  const { id } = await params;
  const requestId = parseInt(id, 10);
  const request = await getRequestDetails(requestId);

  if (!request) {
    notFound();
  }

  // RBAC: Employees can only see their own requests
  if (
    session.user.role === "EMPLOYEE" &&
    request.employeeId !== parseInt(session.user.id, 10)
  ) {
    redirect("/unauthorized");
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="mb-6 text-2xl font-bold">Request Details</h1>

      {/* Request Info Card */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">{request.item.name}</h2>
            <p className="text-sm text-gray-600">
              Requested by{" "}
              <span className="font-medium">{request.employee.name}</span>
            </p>
          </div>
          <span
            className={`rounded px-3 py-1 text-sm font-medium ${getStatusColor(request.status)}`}
          >
            {request.status}
          </span>
        </div>

        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700">Justification:</p>
          <p className="text-sm text-gray-600 italic">
            "{request.justification}"
          </p>
        </div>

        <div className="text-xs text-gray-500">
          Submitted on {new Date(request.createdAt).toLocaleString()}
        </div>
      </div>

      {/* Audit Trail Timeline */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Activity Timeline</h2>

        {request.requestHistories.length === 0 ? (
          <p className="text-sm text-gray-500">No activity yet.</p>
        ) : (
          <div className="space-y-4">
            {request.requestHistories.map((history, index) => (
              <div key={history.id} className="relative flex gap-4">
                {/* Timeline line */}
                {index < request.requestHistories.length - 1 && (
                  <div className="absolute left-4 top-8 h-full w-0.5 bg-gray-200" />
                )}

                {/* Timeline dot */}
                <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <div className="h-3 w-3 rounded-full bg-blue-600" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">
                    {history.changedBy.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    changed status from{" "}
                    <span className="font-medium">{history.oldStatus}</span>
                    {" → "}
                    <span className="font-medium">{history.newStatus}</span>
                  </p>
                  {history.comment && (
                    <p className="mt-1 text-sm text-gray-500 italic">
                      "{history.comment}"
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-400">
                    {new Date(history.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case "PENDING_MANAGER":
      return "bg-yellow-100 text-yellow-800";
    case "APPROVED":
      return "bg-blue-100 text-blue-800";
    case "FULFILLED":
      return "bg-green-100 text-green-800";
    case "REJECTED":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}
