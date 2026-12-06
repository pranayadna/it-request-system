"use client";

import { useState } from "react";
import { RequestForm } from "./RequestForm";
import { EmployeeRequests } from "./EmployeeRequests";
import Table from "@/components/Table";
import type { InventoryItem } from "@/app/generated/prisma/client";
import type { RequestWithItem } from "@/lib/types";

export function EquipmentTable({
  inventoryItems,
  requests,
}: {
  inventoryItems: InventoryItem[];
  requests: RequestWithItem[];
}) {
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const inventoryColumns = [
    {
      header: "Item name",
      accessor: "name",
    },
    {
      header: "Category",
      accessor: "category",
    },
    {
      header: "Available Stock",
      accessor: "availableStock",
    },
    {
      header: "Action",
      render: (item: InventoryItem) => (
        <button
          onClick={() => {
            setIsOpen(true);
            setSelectedItem(item);
          }}
          className={`rounded-2xl px-3 py-1 text-sm bg-[#2B4BB9] text-white font-semibold`}
        >
          Request
        </button>
      ),
    },
  ];

  return (
    <>
      <Table
        data={inventoryItems}
        columns={inventoryColumns}
        getRowId={(item) => item.id}
      />

      <div className="mt-6 flex items-start gap-6">
        {isOpen && selectedItem && <RequestForm selectedItem={selectedItem} />}
        <EmployeeRequests requests={requests} />
      </div>

      {/* <table className="w-full border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Item name
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Category
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Available Stock
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {inventoryItems.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{item.name}</td>
              <td className="border border-gray-300 px-4 py-2">
                {item.category}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                {item.availableStock}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  onClick={() => {
                    setIsOpen(true);
                    setSelectedItem(item);
                  }}
                  className={`rounded-2xl px-3 py-1 text-sm bg-[#2B4BB9] text-white font-semibold`}
                >
                  Request
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </>
  );
}
