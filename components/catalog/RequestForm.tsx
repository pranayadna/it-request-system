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
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      itemName: itemName,
      quantity: 1,
      justification: "",
    },
  });

  async function onSubmit(values: RequestFormValues) {
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.set("itemId", itemId.toString());
      formData.set("itemName", values.itemName);
      formData.set("justification", values.justification);

      const result = await createRequest(formData);

      if (result.error) {
        toast.error(result.error);
      } else if (result.success) {
        toast.success(`Request REQ-${result.requestId} sent to your manager`, {
          description: `${itemName} · You'll be notified when it's approved or rejected.`,
        });
        form.reset();
        onSuccess(result.requestId);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <p className="text-[15px] font-semibold text-[#17181C] lg:text-[13px]">
          {itemName}
        </p>

        <FormField
          control={form.control}
          name="justification"
          render={({ field }) => (
            <FormItem className="gap-1.5">
              <FormLabel className="text-xs font-semibold lg:text-[11px]">
                Reason
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Why do you need it?"
                  className="min-h-24 rounded-md border-[#CFCFCA] bg-white text-[15px] lg:min-h-16 lg:text-xs"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-[11px]" />
            </FormItem>
          )}
        />

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#2B4BB9] text-sm font-semibold text-white hover:bg-[#1E3690] disabled:opacity-70 lg:h-9.5 lg:rounded lg:text-xs"
          >
            {isLoading && (
              <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
            {isLoading ? "Submitting..." : "Submit request"}
          </button>
          <button
            type="button"
            onClick={() => onSelect(null)}
            className="h-12 cursor-pointer rounded-md border border-[#DEDED9] bg-white px-4 text-sm font-medium hover:bg-[#F3F3F1] lg:h-9.5 lg:rounded lg:px-3.5 lg:text-xs"
          >
            Cancel
          </button>
        </div>
      </form>
    </Form>
  );
}
