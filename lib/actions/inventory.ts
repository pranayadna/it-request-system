"use server"; // 🚨 THIS DIRECTIVE IS MANDATORY. It tells Next.js this runs on the server.

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// 1. Define the validation schema
const inventorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  totalStock: z.coerce.number().min(0, "Stock must be 0 or more"),
  availableStock: z.coerce.number().min(0, "Available stock must be 0 or more"),
});

// 2. Create the Server Action
export async function addInventoryItem(formData: FormData) {
  // const session = await auth();

  // if (!session || session.user.role !== 'IT_ADMIN') {
  //   return { error: 'Unauthorized: Only IT Admins can create new item.' }
  // }

  // TODO A: Extract data from formData
  // Hint: formData.get('name'), etc.
  const data = {
    name: formData.get("name"),
    category: formData.get("category"),
    totalStock: formData.get("totalStock"),
    availableStock: formData.get("availableStock"),
  };

  // TODO B: Validate the data with Zod
  // Hint: const validatedData = inventorySchema.safeParse({ name, category, totalStock, availableStock })
  // If !validatedData.success, return { error: validatedData.error.flatten().fieldErrors }
  const validatedData = inventorySchema.safeParse({
    name: data.name,
    category: data.category,
    totalStock: data.totalStock,
    availableStock: data.availableStock,
  });

  if (!validatedData.success) {
    return { errors: validatedData.error.flatten().fieldErrors };
  }

  // TODO C: Save to database using Prisma
  // Hint: await prisma.inventoryItem.create({ data: validatedData.data })
  await prisma.inventoryItem.create({ data: validatedData.data }); // is it fine write like this???

  // TODO D: Tell Next.js to refresh the inventory page cache
  // Hint: revalidatePath('/admin/inventory')
  revalidatePath("/dashboard/it-admin/inventory");

  // TODO E: Return a success message
  // Hint: return { success: 'Item added successfully!' }
  return { success: "Item added successfully!" };
}

// Add this to your existing app/actions/inventory.ts file

export async function getInventoryItems() {
  const items = await prisma.inventoryItem.findMany({
    orderBy: { createdAt: "desc" }, // Show newest items first
  });
  return items;
}

// Add this to app/actions/inventory.ts

export async function deleteInventoryItem(itemId: number) {
  // TODO A: Delete the item from the database
  // Hint: await prisma.inventoryItem.delete({ where: { id: itemId } })
  await prisma.inventoryItem.delete({ where: { id: itemId } });

  // TODO B: Revalidate the path to refresh the cache
  // Hint: revalidatePath('/admin/inventory')
  revalidatePath("/admin/inventory");

  // TODO C: Return a success message
  // Hint: return { success: 'Item deleted successfully!' }
  return { success: "Item deleted successfully!" };
}

export async function updateInventoryItem(itemId: number, formData: FormData) {
  // TODO A: Extract data from formData (same as addInventoryItem)
  const data = {
    name: formData.get("name"),
    category: formData.get("category"),
    totalStock: formData.get("totalStock"),
    availableStock: formData.get("availableStock"),
  };

  // TODO B: Validate with Zod (same schema as add)
  const validatedData = inventorySchema.safeParse({
    name: data.name,
    category: data.category,
    totalStock: data.totalStock,
    availableStock: data.availableStock,
  });

  if (!validatedData.success) {
    return { errors: validatedData.error.flatten().fieldErrors };
  }

  // TODO C: Update the database
  // Hint: await prisma.inventoryItem.update({
  //   where: { id: itemId },
  //   data: validatedData.data
  // })
  await prisma.inventoryItem.update({
    where: { id: itemId },
    data: validatedData.data,
  });

  // TODO D: Revalidate the path
  revalidatePath("/admin/inventory");

  // TODO E: Return success message
  return { success: "Item updated successfully!" };
}

export async function getAvailableItems() {
  const items = await prisma.inventoryItem.findMany({
    where: { availableStock: { gt: 0 } }, // Only items with stock > 0
    orderBy: { name: "asc" },
  });
  return items;
}
