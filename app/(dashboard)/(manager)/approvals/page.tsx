import { ApprovalTable } from "@/app/(dashboard)/(manager)/approvals/ApprovalTable";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ManagerDashboard() {
  const session = await auth();

  if (!session) {
    return;
  }

  if (session.user.role !== "MANAGER") {
    redirect("/unauthorized");
  }

  const managerId = parseInt(session.user.id, 10);

  //   const employee = await prisma.user.findUnique({
  //     where: { id: employeeId },
  //     select: {managerId: true}
  //   });

  //   console.log("employee:", employee);

  //   const managerId = parseInt(employee?.managerId , 10);

  //   const manager = await prisma.user.findUnique({
  //     where: { id: employee?.id },
  //     include: {
  //         // members: true,
  //       members: {
  //         include: { requests: true },
  //       },
  //     },
  //   });

  const approvalRequests = await prisma.request.findMany({
    where: {
      employee: {
        managerId: managerId,
      },
    },
    include: {
      employee: true,
      item: true,
      requestHistories: true,
    },
    orderBy: { createdAt: "desc" },
  });

  console.log("member's requests:", approvalRequests);

  return (
    <div className="">
      <header className="flex justify-between p-6 flex-wrap bg-gray-900 border-b-2 border-b-stone-200">
        <div className="flex items-center gap-7">
          <div className="flex items-center gap-2.5">
            <div className="bg-white w-8 h-8 flex justify-center items-center rounded-lg">
              <svg
                height="18"
                width="18"
                viewBox="39.4 23 18 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  transform="matrix(.75 0 0 .75 39.4 23)"
                >
                  <rect height="12" width="18" rx="2" x="3" y="4" />
                  <path d="M8 20h8m-4-4v4" />
                </g>
              </svg>
            </div>

            <h1 className="font-bold text-base text-white">Kit Desk</h1>

            <div className="bg-gray-800 text-stone-300 px-2 py-1 font-medium text-xs rounded-md">
              MANAGER
            </div>
          </div>

          <ul className="flex gap-5 text-sm font-medium">
            {/* move Link to client component because using usePathname */}
            <Link
              href={`/dashboard/employee`}
              //   className="text-blue-600 hover:underline"
              className="underline decoration-white decoration-2 underline-offset-8 text-white"
            >
              Catalog
            </Link>
            <p className="text-white">|</p>
            <Link
              href={`/dashboard/manager`}
              //   className="text-blue-600 hover:underline"
              className="text-stone-400"
            >
              Approvals
            </Link>
            {/* <li className="underline decoration-white decoration-2 underline-offset-8 text-white">
              Request
            </li> */}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          {/* <a className="font-medium text-sm text-indigo-200 underline">
            Switch to employee view
          </a> */}
          <div className="bg-gray-800 w-9 h-9 rounded-full text-white font-semibold flex justify-center items-center text-sm">
            HW
          </div>
        </div>
      </header>

      <div className="p-8">
        <div className="flex justify-between">
          <h2 className="mb-4 text-xl font-semibold">Approvals</h2>
        </div>
        {approvalRequests.length === 0 ? (
          <p className="text-gray-500">
            There&apos;re no request from you team member yet.
          </p>
        ) : (
          <ApprovalTable approvalRequests={approvalRequests} />
        )}
      </div>
    </div>
  );
}
