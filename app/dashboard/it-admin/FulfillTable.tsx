"use client";

import { useState } from "react";
import { RequestForm } from "./RequestForm";
import { EmployeeRequests } from "./EmployeeRequests";
import Table from "@/components/Table";
import { FulfillForm } from "./FulfillForm";

export function FulfillTable({ request }) {
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const fulfillColumns = [
    {
      header: "Request",
      accessor: "employee.name",
    },
    {
      header: "Requester",
      accessor: "item.name",
    },
    {
      header: "Status",
      accessor: "status",
    },
    {
      header: "Action",
      render: (item) => (
        <>
          <button
            onClick={() => {
              setIsOpen(true);
              setSelectedId(item.id);
            }}
            className={`rounded-2xl px-3 py-1 text-sm text-white bg-green-600 border-2 font-semibold`}
          >
            Fullfil
          </button>
          <button
            onClick={() => {
              setIsOpen(true);
              setSelectedId(item.id);
            }}
            className={`rounded-2xl px-3 py-1 text-sm bg-white border-2 font-semibold`}
          >
            Details
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <Table data={request} columns={fulfillColumns} />

      {/* <div className="mt-6 flex items-start gap-6"> */}
        {/* {isOpen && <FulfillForm request={request} />} */}
        {/* <EmployeeRequests requests={requests} /> */}
      {/* </div> */}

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
