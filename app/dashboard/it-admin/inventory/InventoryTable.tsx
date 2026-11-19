"use client";

import { useState } from "react";
// import { RequestForm } from "./RequestForm";
// import { EmployeeRequests } from "./EmployeeRequests";
import Table from "@/components/Table";
import { InventoryNewItemForm } from "./InventoryNewItemForm";

export function InventoryTable({ inventoryItems }) {
  const [selectedItem, setSelectedItem] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const inventoryColumns = [
    {
      header: "Item",
      accessor: "name",
    },
    {
      header: "Category",
      accessor: "category",
    },
    {
      header: "In Stock",
      accessor: "availableStock",
    },
    {
      header: "Assigned",
      // accessor: "assigned",
      render: (item) =>
        item.units.filter((unit) => unit.status === "ASSIGNED").length,
    },
    {
      header: "Status",
      accessor: "status",
    },
    {
      header: "Action",
      expandable: true,
      render: () => (
        <button
          onClick={() => {
            setIsOpen(true);
            // setSelectedItem(item);
          }}
          className={`rounded-2xl px-3 py-1 text-sm font-semibold border border-black `}
        >
          <div className="flex flex-row items-center gap-1">
            <p>Units</p>
            <p className="relative -top-1.25">&#8964;</p>
          </div>
        </button>
      ),
    },
  ];

  const unitColumns = [
    { header: "Asset Tag", accessor: "id" },
    { header: "Status", accessor: "status" },
  ];

  return (
    <>
      {/* <Table data={inventoryItems} columns={inventoryColumns} /> */}

      <Table
        data={inventoryItems}
        columns={inventoryColumns}
        getRowId={(item) => item.id}
        renderExpanded={(item) => (
          <div className="p-2">
            <h3 className="mb-3 font-semibold">Units</h3>

            <Table
              data={item.units}
              columns={unitColumns}
              getRowId={(unit) => unit.id}
            />
          </div>
        )}
      />

      <div className="mt-6 flex items-start gap-6">
        {/* {isOpen && <InventoryNewItemForm />} */}
        {/* <EmployeeRequests requests={requests} /> */}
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
