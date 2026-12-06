import { RequestStatus } from "@/app/generated/prisma/enums";
import { auth } from "../auth";
import { prisma } from "../db";

export async function getInventoryItems() {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("Unauthorized. Please login first.");
    }

    const inventoryItems = await prisma.inventoryItem.findMany();

    return inventoryItems;
  } catch (error) {
    console.error("Failed to fetch inventory:", error);
    throw new Error("Failed to fetch inventory items.");
  }
}

export async function getRequests() {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("Unauthorized. Please login first.");
    }

    const employeeId = parseInt(session.user.id, 10);

    const requests = await prisma.request.findMany({
      where: { employeeId: employeeId },
      include: {
        item: true,
        requestHistories: { orderBy: { createdAt: "asc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    return requests;
  } catch (error) {
    console.error("Failed to fetch requests:", error);
    throw new Error("Failed to fetch requests.");
  }
}

export async function getRequestsTotal(status: RequestStatus) {
  try {
    const session = await auth();

    if (!session) {
      throw new Error("Unauthorized. Please login first.");
    }

    const employeeId = parseInt(session.user.id, 10);

    const requests = await prisma.request.findMany({
      where: { employeeId: employeeId, status: status },
      // include: { item: true },
      // orderBy: { createdAt: "desc" },
    });

    return requests.length;
  } catch (error) {
    console.error("Failed to fetch requests total:", error);
    throw new Error("Failed to fetch requests total.");
  }
}
