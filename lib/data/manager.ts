import { RequestStatus } from "@/app/generated/prisma/enums";
import { auth } from "../auth";
import { prisma } from "../db";

export async function getEmployeeRequests() {
  try {
    const session = await auth();

    if (!session || session.user.role !== "MANAGER") {
      throw new Error("Unauthorized: Only Managers can open this request list.");
    }

    const managerId = parseInt(session.user.id, 10);

    return await prisma.request.findMany({
      where: { employee: { managerId } },
      include: { employee: true, item: true, requestHistories: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Failed to fetch employee's requests:", error);
    throw new Error("Failed to fetch employee's requests.");
  }
}

export async function getEmployeeRequestsTotal(status: RequestStatus) {
  try {
    const session = await auth();

    // if (!session) {
    //   throw new Error("Unauthorized. Please login first.");
    // }
    if (
      !session ||
      (session.user.role !== "MANAGER" && session.user.role !== "IT_ADMIN")
    ) {
      throw new Error(
        "Unauthorized: Only Managers or IT Admins can open this request list.",
      );
    }

    const employeeId = parseInt(session.user.id, 10);

    const requests = await prisma.request.findMany({
      where: { employeeId: employeeId, status: status },
      // include: { item: true },
      // orderBy: { createdAt: "desc" },
    });

    const employeeRequests = await prisma.request.findMany({
      where: {
        employee: {
          managerId: employeeId,
        },
        status: status,
      },
      // include: {
      //   employee: true,
      //   item: true,
      //   requestHistories: true,
      // },
      // orderBy: { createdAt: "desc" },
    });

    // console.log('employee request:', employeeRequests );
    

    return employeeRequests.length;
  } catch (error) {
    console.error("Failed to fetch employee's requests total:", error);
    throw new Error("Failed to fetch employee's requests total.");
  }
}
