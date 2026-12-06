import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { InventoryTable } from "./InventoryTable";
import { AddItemButton } from "./AddItemButton";
import { InventoryStats } from "./InventoryStats";

export default async function ITAdminDashboard() {
  const session = await auth();

  if (!session) {
    return;
  }

  if (session.user.role !== "IT_ADMIN") {
    redirect("/unauthorized");
  }

  const inventoryItems = await prisma.inventoryItem.findMany({
    orderBy: { name: "asc" },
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

  const countByStatus = (status: string) =>
    inventoryItems.filter((item) => item.status === status).length;

  const inventoryStats = [
    {
      label: "Total items",
      value: inventoryItems.length,
      style: "text-gray-900",
    },
    {
      label: "In stock",
      value: countByStatus("IN_STOCK"),
      style: "text-[#1F6B3A]",
    },
    {
      label: "Low stock",
      value: countByStatus("LOW_STOCK"),
      style: "text-[#9A3A0C]",
    },
    {
      label: "Out of stock",
      value: countByStatus("OUT_OF_STOCK"),
      style: "text-red-700",
    },
  ];

  return (
    <main>
      <div className="mx-4 mt-6 mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:mx-6 lg:mt-8 lg:mb-6">
        <div>
          <p className="font-medium text-xs tracking-wider uppercase text-gray-600 mb-2">
            Stock & assets
          </p>
          <h1 className="font-bold text-2xl tracking-tight text-gray-900 lg:text-3xl">
            Inventory
          </h1>
        </div>
        <AddItemButton />
      </div>

      <InventoryStats stats={inventoryStats} />

      <InventoryTable inventoryItems={inventoryItems} />
    </main>
  );
}
