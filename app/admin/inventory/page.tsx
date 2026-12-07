import { getInventoryItems } from "@/lib/actions/inventory";
import { AddItemForm } from "./AddItemForm";
import { DeleteButton } from "./DeleteButton";
import { EditButton } from "./EditButton";

export const dynamic = "force-dynamic";

export default async function AdminInventoryPage() {
  // 🪄 This runs on the server! No useEffect needed.
  const items = await getInventoryItems();

  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold">Manage Inventory</h1>

      {/* Pass the items down to the client component */}
      <AddItemForm />

      {/* Display the items in a table */}
      <div className="mt-8">
        <h2 className="mb-4 text-xl font-semibold">Current Inventory</h2>
        {items.length === 0 ? (
          <p className="text-gray-500">
            No items yet. Add your first item above!
          </p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            {/* // In the table, add a new column for actions: */}
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Name
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Category
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right">
                  Total Stock
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right">
                  Available
                </th>
                <th className="border border-gray-300 px-4 py-2 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    {item.name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {item.category}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-right">
                    {item.totalStock}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-right">
                    {item.availableStock}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-center">
                    <div className="flex justify-center gap-2">
                      <EditButton item={item} />
                      <DeleteButton itemId={item.id} itemName={item.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
