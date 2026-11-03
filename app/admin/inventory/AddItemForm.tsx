"use client";

import { useState } from "react";
import { addInventoryItem } from "@/app/actions/inventory";

export default function AddItemForm({ initialItems }) {
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<any>(null);

  // TODO: Create a handleSubmit function
  // 1. Call addInventoryItem(formData)
  // 2. Check if the result has an 'error' property -> setErrors(result.error)
  // 3. Check if the result has a 'success' property -> setMessage(result.success) and reset the form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrors(null);

    try {
      const formData = new FormData(e.currentTarget);
      const response = await addInventoryItem(formData);

      if (response.errors) setErrors(response.errors);
      else if (response.success) {
        setMessage(response.success);
        e.currentTarget.reset();
      }
    } catch (error) {
      setMessage(error);
    }
  };

  return (
    <div className="">
      {/* <h1 className="mb-6 text-2xl font-bold">Manage Inventory</h1> */}

      {/* Display success or error messages here */}

      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        {/* 
          NOTE: Notice we use `action={addInventoryItem}` directly on the form! 
          Next.js handles the FormData submission automatically.
        */}
        <div>
          <label className="block text-sm font-medium">Item Name</label>
          <input name="name" className="w-full rounded border p-2" required />
          {/* Display name error if it exists */}
        </div>

        <div>
          <label className="block text-sm font-medium">Category</label>
          <input
            name="category"
            className="w-full rounded border p-2"
            required
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium">Total Stock</label>
            <input
              name="totalStock"
              type="number"
              className="w-full rounded border p-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium">Available Stock</label>
            <input
              name="availableStock"
              type="number"
              className="w-full rounded border p-2"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Add Item
        </button>
      </form>
    </div>
  );
}
