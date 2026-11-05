"use client";

import { useState } from "react";
import { addInventoryItem } from "@/app/actions/inventory";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner"; // ✅ IMPORT TOAST

export function AddItemForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Grab the form now: e.currentTarget becomes null after the first await
    const form = e.currentTarget;

    try {
      const formData = new FormData(form);
      const result = await addInventoryItem(formData);

      if (result.errors) {
        // ✅ SHOW ERROR TOAST
        toast.error("Failed to add item", {
          description: Object.values(result.errors).flat().join(", "),
        });
      } else if (result.success) {
        // ✅ SHOW SUCCESS TOAST
        toast.success("Item added successfully!", {
          description: result.success,
        });
        form.reset(); // Clear the form
      }
    } catch (err) {
      console.error(err);
      // ✅ SHOW UNEXPECTED ERROR TOAST
      toast.error("An unexpected error occurred", {
        description: "Please try again or contact support.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Item Name</label>
            <Input
              name="name"
              placeholder="e.g., MacBook Pro 16-inch"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Category</label>
            <Input name="category" placeholder="e.g., Laptop" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Total Stock</label>
              <Input name="totalStock" type="number" min="0" required />
            </div>
            <div>
              <label className="text-sm font-medium">Available Stock</label>
              <Input name="availableStock" type="number" min="0" required />
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Adding..." : "Add Item"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

// "use client";

// import { useState } from "react";
// import { addInventoryItem } from "@/app/actions/inventory";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { toast } from "sonner";

// export default function AddItemForm({ initialItems }) {
//   const [message, setMessage] = useState("");
//   const [errors, setErrors] = useState<any>(null);

//   // TODO: Create a handleSubmit function
//   // 1. Call addInventoryItem(formData)
//   // 2. Check if the result has an 'error' property -> setErrors(result.error)
//   // 3. Check if the result has a 'success' property -> setMessage(result.success) and reset the form
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     setErrors(null);

//     try {
//       const formData = new FormData(e.currentTarget);
//       const response = await addInventoryItem(formData);

//       if (response.errors) {
//         // setErrors(response.errors);
//         // Show error toast:
//         toast.error("Failed to add item");
//       } else if (response.success) {
//         // Show success toast:
//         toast.success("Item added successfully!");
//         // setMessage(response.success);
//         e.currentTarget.reset();
//       }
//     } catch (error) {
//       setMessage(error);
//     }
//   };

//   return (
//     <div className="">
//       {/* <h1 className="mb-6 text-2xl font-bold">Manage Inventory</h1> */}

//       {/* Display success or error messages here */}

//       <form onSubmit={handleSubmit} className="max-w-md space-y-4">
//         {/*
//           NOTE: Notice we use `action={addInventoryItem}` directly on the form!
//           Next.js handles the FormData submission automatically.
//         */}
//         <div>
//           <label className="block text-sm font-medium">Item Name</label>
//           <Input name="name" placeholder="Item name" required />
//           {/* <input name="name" className="w-full rounded border p-2" required /> */}
//           {/* Display name error if it exists */}
//         </div>

//         <div>
//           <label className="block text-sm font-medium">Category</label>
//           <input
//             name="category"
//             className="w-full rounded border p-2"
//             required
//           />
//         </div>

//         <div className="flex gap-4">
//           <div className="flex-1">
//             <label className="block text-sm font-medium">Total Stock</label>
//             <input
//               name="totalStock"
//               type="number"
//               className="w-full rounded border p-2"
//               required
//             />
//           </div>
//           <div className="flex-1">
//             <label className="block text-sm font-medium">Available Stock</label>
//             <input
//               name="availableStock"
//               type="number"
//               className="w-full rounded border p-2"
//               required
//             />
//           </div>
//         </div>

//         {/* <button
//           type="submit"
//           className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//         >
//           Add Item
//         </button> */}
//         <Button
//           type="submit"
//           // disabled={isLoading}
//         >
//           {/* {isLoading ? 'Adding...' : 'Add Item'} */}
//           Add Item
//         </Button>
//       </form>
//     </div>
//   );
// }
