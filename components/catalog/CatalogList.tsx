import { getInventoryItems, getRequests } from "@/lib/data/employee";
import CatalogClient from "./CatalogClient";

export default async function CatalogList() {
  const [items, requests] = await Promise.all([
    getInventoryItems(),
    getRequests(),
  ]);

  // A user with no requests yet must still see the catalog
  if (!items.length) {
    return (
      <p className="mx-4 rounded-xl border border-[#E3E3DF] bg-white p-6 text-center text-[13px] text-[#55575E] lg:mx-6">
        The catalog is empty right now. Check back once IT adds equipment.
      </p>
    );
  }

  return <CatalogClient inventoryItems={items} requests={requests} />;
}
