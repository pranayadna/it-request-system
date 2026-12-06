"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { success, z } from "zod";
import { auth } from "@/lib/auth";

const requestSchema = z.object({
  itemId: z.coerce.number(),
  justification: z
    .string()
    .min(10, "Justification must be at least 10 characters"),
});

export async function createRequest(formData: FormData) {
  // TODO A: Get the current user session
  // Hint: const session = await auth()
  // If no session, throw an error
  const session = await auth();

  if (!session) {
    // throw new Error("Please login first");
    return { error: "Please login first" };
  }

  // TODO B: Extract and validate the form data
  // Hint: const validatedData = requestSchema.safeParse({...})
  const data = {
    itemId: Number(formData.get("itemId")),
    justification: formData.get("justification"),
  };

  const validatedData = requestSchema.safeParse({
    itemId: data.itemId,
    justification: data.justification,
  });

  if (!validatedData.success) {
    return { error: validatedData.error.issues[0].message };
  }

  // TODO C: Check for duplicate active requests
  // Query: Find if this user already has a request with status PENDING_MANAGER or APPROVED
  // Hint: await prisma.request.findFirst({ where: { employeeId: session.user.id, status: { in: ['PENDING_MANAGER', 'APPROVED'] } } })
  // If found, return { error: 'You already have an active request' }
  const employeeId = parseInt(session.user.id, 10);
  // const checkDuplicate = await prisma.request.findFirst({
  //   where: {
  //     employeeId: employeeId,
  //     status: { in: ["PENDING_MANAGER", "APPROVED"] },
  //   },
  // });

  // if (checkDuplicate) {
  //   return { error: "You already have an active request" };
  // }

  // TODO D: Check if the item has available stock
  // Hint: const item = await prisma.inventoryItem.findUnique({ where: { id: validatedData.data.itemId } })
  // If item.availableStock <= 0, return { error: 'Item is out of stock' }
  const item = await prisma.inventoryItem.findUnique({
    where: { id: validatedData.data.itemId },
  });

  if (!item || item.availableStock <= 0) {
    return { error: "Item is out of stock" };
  }

  // TODO E: Create the request in the database
  // Hint: await prisma.request.create({ data: { employeeId: session.user.id, itemId: ..., justification: ..., status: 'PENDING_MANAGER' } })
  //   const employeeId = parseInt(session.user.id, 10);
  const newRequest = await prisma.request.create({
    data: {
      employeeId: employeeId,
      itemId: validatedData.data.itemId,
      justification: validatedData.data.justification,
      status: "PENDING_MANAGER",
    },
  });

  // TODO F: Revalidate the employee's dashboard
  // Hint: revalidatePath('/dashboard')
  revalidatePath("/catalog");
  revalidatePath("/my-requests");

  // TODO G: Return success
  return { success: "Request created succesfully!", requestId: newRequest.id };
}

export async function getRequestDetails(requestId: number) {
  const request = await prisma.request.findUnique({
    where: { id: requestId },
    include: {
      employee: true,
      item: true,
      requestHistories: {
        include: {
          changedBy: true, // Include the user who made each change
        },
        orderBy: { id: "asc" }, // Chronological order
      },
    },
  });
  return request;
}
