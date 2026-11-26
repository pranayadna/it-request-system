import { getInventoryItems, getRequests } from "@/lib/data/employee";
import CatalogClient from "./CatalogClient";

export default async function CatalogList() {
  const items = await getInventoryItems();
  const requests = await getRequests();

  if (!items.length || !requests.length) return null;

  return <CatalogClient inventoryItems={items} requests={requests} />;
}
