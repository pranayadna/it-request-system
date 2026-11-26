import { z } from "zod";

export const requestSchema = z.object({
  itemName: z.string().min(1, "Please select an item"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  justification: z.string().min(10, "Please provide at least 10 characters"),
});

export type RequestFormValues = z.infer<typeof requestSchema>;