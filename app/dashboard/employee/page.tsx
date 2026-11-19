import { prisma } from "@/lib/db";
import { EquipmentTable } from "./EquipmentTable";
import { auth } from "@/lib/auth";
import Link from "next/link";
// import { RequestForm } from "./RequestForm";
// import { useState } from "react";

export default async function EmployeeDashboard() {
  const session = await auth();

  if (!session) return;

  // const managerMenu = session.user.role === "MANAGER";
  // const ITAdminMenu = session.user.role === "IT_ADMIN";

  // console.log("managerMenu:", managerMenu);

  const inventoryItems = await prisma.inventoryItem.findMany(); // maybe can move to server action
  //   console.log("inventoryItems:", inventoryItems);

  // console.log("session:", session);

  const employeeId = parseInt(session.user.id, 10);

  const requests = await prisma.request.findMany({
    where: { employeeId: employeeId },
    include: { item: true },
    orderBy: { createdAt: "desc" },
  });

  //   console.log("requests:", requests);

  return (
    // <div className="p-8">
    <div className="">

      {/* <header className="flex justify-between p-6 flex-wrap bg-white border-b-2 border-b-stone-200">
        <div className="flex items-center gap-7">
          <div className="flex items-center gap-2.5">
            <div className="bg-gray-900 w-8 h-8 flex justify-center items-center rounded-lg">
              <svg
                height="18"
                width="18"
                viewBox="39.4 23 18 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="none"
                  stroke="#FFF"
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

            <h1 className="font-bold text-base text-gray-900">Kit Desk</h1>
          </div>

          <ul className="flex gap-5 text-sm font-medium">
            <Link
              href={`/dashboard/employee`}
              className="underline decoration-gray-900 decoration-2 underline-offset-8 text-gray-900"
            >
              Catalog
            </Link>
            {managerMenu && (
              <>
                <p className="text-[#4A4C52]">|</p>
                <Link
                  href={`/dashboard/manager`}
                  //   className="text-blue-600 hover:underline"
                  className="text-stone-400"
                >
                  Approvals
                </Link>
              </>
            )}
            {ITAdminMenu && (
              <>
                <p className="text-[#4A4C52]">|</p>
                <Link
                  href={`/dashboard/it-admin`}
                  //   className="text-blue-600 hover:underline"
                  className="text-stone-400"
                >
                  Fulfillment queue
                </Link>
              </>
            )}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <h2>{session?.user.name}</h2>
          <div className="bg-blue-100 w-9 h-9 rounded-full text-blue-900 font-semibold flex justify-center items-center text-sm">
            AR
          </div>
        </div>
      </header> */}

      <div className="p-8">
        <div className="flex justify-between">
          <h2 className="mb-4 text-xl font-semibold">Equipment Catalogue</h2>
        </div>
        {inventoryItems.length === 0 ? (
          <p className="text-gray-500">Inventory is empty.</p>
        ) : (
          <EquipmentTable inventoryItems={inventoryItems} requests={requests} />
        )}
      </div>
    </div>
    // </div>
  );
}
