"use client";

import { useState, Fragment, type ReactNode } from "react";

type Column<T> = {
  header: string;
  accessor?: string;
  render?: (item: T) => ReactNode;
  expandable?: boolean;
};

type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  getRowId: (item: T) => string | number;
  renderExpanded?: (item: T) => ReactNode;
};

export default function Table<T>({
  data,
  columns,
  getRowId,
  renderExpanded,
}: TableProps<T>) {
  const [expandedRows, setExpandedRows] = useState<(string | number)[]>([]);

  const toggleRow = (id: string | number) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id],
    );
  };

  const getNestedValue = (item: any, accessor: string): any => {
    return accessor.split(".").reduce((obj, key) => obj?.[key], item);
  };

  return (
    <table className="w-full border-collapse border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          {columns.map((column) => (
            <th
              key={column.accessor ?? column.header}
              className="border border-gray-300 px-4 py-2 text-left"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((item) => {
          const id = getRowId(item);
          const isExpanded = expandedRows.includes(id);

          return (
            <Fragment key={id}>
              {/* Parent row */}
              <tr className="hover:bg-gray-50">
                {columns.map((column) => (
                  <td
                    key={column.accessor ?? column.header}
                    className="border border-gray-300 px-4 py-2"
                  >
                    {column.expandable ? (
                      <button
                        type="button"
                        onClick={() => toggleRow(id)}
                        className="rounded border px-3 py-1"
                      >
                        Units {isExpanded ? "⌃" : "⌄"}
                      </button>
                    ) : column.render ? (
                      column.render(item)
                    ) : (
                      String(getNestedValue(item, column.accessor!) ?? "-")
                    )}
                  </td>
                ))}
              </tr>

              {/* Expanded row */}
              {isExpanded && renderExpanded && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="border border-gray-300 bg-gray-50 p-4"
                  >
                    {renderExpanded(item)}
                  </td>
                </tr>
              )}
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
