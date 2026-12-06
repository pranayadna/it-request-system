import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { ApprovalForm } from "../(dashboard)/(manager)/approvals/ApprovalForm";

export default async function ManagerDashboard() {
  const session = await auth();
  if (!session) redirect("/login");

  // RBAC Check: Only Managers and IT Admins can see this
  if (session.user.role !== "MANAGER" && session.user.role !== "IT_ADMIN") {
    redirect("/unauthorized");
  }

  // Fetch only requests that are waiting for the manager
  const pendingRequests = await prisma.request.findMany({
    where: { status: "PENDING_MANAGER" },
    include: {
      employee: true,
      item: true,
      requestHistories: true,
    },
    orderBy: { createdAt: "asc" }, // Oldest first
  });

  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold">Manager Approval Dashboard</h1>

      {pendingRequests.length === 0 ? (
        <p className="text-gray-500">
          No pending requests to review. Great job!
        </p>
      ) : (
        <div className="space-y-6">
          {pendingRequests.map((req) => (
            <div
              key={req.id}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{req.item.name}</h3>
                  <p className="text-sm text-gray-600">
                    Requested by{" "}
                    <span className="font-medium">{req.employee.name}</span> on{" "}
                    {new Date(req.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="rounded bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
                  PENDING MANAGER
                </span>
              </div>

              <div className="mb-4 rounded bg-gray-50 p-3">
                <p className="text-sm font-medium text-gray-700">
                  Justification:
                </p>
                <p className="text-sm text-gray-600 italic">
                  &quot;{req.justification}&quot;
                </p>
              </div>

              {/* Pass the request to the client component for the form */}
              <ApprovalForm request={req} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
