import { ApprovalTable } from "@/app/(dashboard)/(manager)/approvals/ApprovalTable";
import CardList from "@/components/CardList";
import PageTitle from "@/components/layout/PageTitle";
import { auth } from "@/lib/auth";
import {
  getEmployeeRequests,
  getEmployeeRequestsTotal,
} from "@/lib/data/manager";
import { prisma } from "@/lib/db";
import { statsCards } from "@/lib/utils";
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

  // const approvalRequests = await prisma.request.findMany({
  //   where: {
  //     employee: {
  //       managerId: managerId,
  //     },
  //   },
  //   include: {
  //     employee: true,
  //     item: true,
  //     requestHistories: true,
  //   },
  //   orderBy: { createdAt: "desc" },
  // });

  // const requestStats = await Promise.all(
  //     statsCards.map((s) => getRequestsTotal(s.status)),
  //   );

  const employeeRequestStats = await Promise.all(
    statsCards.map((s) => getEmployeeRequestsTotal(s.status)),
  );

  const approvalRequests = await getEmployeeRequests();

  return (
    <main>
      <PageTitle eyebrow="YOUR TEAM’S REQUESTS" title="Approvals" />

      <CardList stats={employeeRequestStats} rejected={false} manager />

      <ApprovalTable approvalRequests={approvalRequests} />
    </main>
  );
}
