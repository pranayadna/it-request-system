"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { requestSchema, RequestFormValues } from "@/schemas/requestSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { InventoryItem } from "@/app/generated/prisma/client";
import { useState } from "react";
import { createRequest } from "@/lib/actions/request";
import { toast } from "sonner";

interface RequestFormProps {
  itemId: number;
  itemName: string;
  onSelect: (item: InventoryItem | null) => void;
  onSuccess: (requestId: number) => void;
}

export default function RequestForm({
  itemId,
  itemName,
  onSelect,
  onSuccess,
}: RequestFormProps) {
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      itemName: itemName,
      quantity: 1,
      justification: "",
    },
  });

  // function onSubmit(values: RequestFormValues) {
  async function onSubmit(values: RequestFormValues) {
    setIsLoading(true);
    setMessage("");
    setErrors(null);

    try {
      const formData = new FormData();

      formData.set("itemId", itemId.toString());
      formData.set("itemName", values.itemName);
      // formData.set("quantity", values.quantity.toString());
      formData.set("justification", values.justification);

      const result = await createRequest(formData);

      if (result.error) {
        // setErrors(result.error);
        toast.error("Failed to submit request");
      } else if (result.success) {
        // setMessage(result.success);
        toast.success("Request submitted successfully");
        form.reset();
        onSuccess(result.requestId);
      }
    } catch {
      // setErrors("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }
  // }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="itemName"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <div className="text-sm font-medium text-gray-700 py-2">
                  {field.value}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="justification"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Justification</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Explain why you need this equipment..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">
          {isLoading && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          )}

          {isLoading ? "Submitting..." : "Submit Request"}
        </Button>
        <Button type="button" variant="outline" onClick={() => onSelect(null)}>
          Cancel
        </Button>
      </form>
    </Form>
  );
}
