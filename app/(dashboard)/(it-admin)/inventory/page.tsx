import { ApprovalTable } from "@/app/(dashboard)/(manager)/approvals/ApprovalTable";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import { InventoryTable } from "./InventoryTable";
import { AddItemButton } from "./AddItemButton";

export default async function ITAdminDashboard() {
  const session = await auth();

  if (!session) {
    return;
  }

  if (session.user.role !== "IT_ADMIN") {
    redirect("/unauthorized");
  }

  const inventoryItems = await prisma.inventoryItem.findMany({
    include: {
      units: {
        include: {
          assigned: true,
        },
      },
    },
  });

  // console.log("inventoryItems:", inventoryItems);

  //   const managerId = parseInt(session.user.id, 10);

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

  // const fulfillRequests = await prisma.request.findMany({
  //   where: {
  //     //   employee: {
  //     //     managerId: managerId,
  //     //   },
  //     status: "APPROVED",
  //   },
  //   include: {
  //     employee: true,
  //     item: true,
  //     requestHistories: true,
  //   },
  //   orderBy: { createdAt: "desc" },
  // });

  // console.log("fulfill requests:", fulfillRequests);

  return (
    <div className="">
      <div className="p-8">
        <div className="flex justify-between mb-2">
          <h2 className="mb-4 text-xl font-semibold">Inventory</h2>
          <AddItemButton />
        </div>
        {inventoryItems.length === 0 ? (
          <p className="text-gray-500">
            There&apos;re no approve request that&apos;s need to be fulfill.
          </p>
        ) : (
          <InventoryTable inventoryItems={inventoryItems} />
        )}
      </div>
    </div>
  );
}
