import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { RequestForm } from "../../../components/catalog/old/RequestForm";
import Link from "next/link";

export default async function EmployeeDashboard() {
  const session = await auth();
  if (!session) redirect("/login");

  if (session.user.role === "IT_ADMIN") {
    redirect("/dashboard/it-admin");
  }

  if (session.user.role === "MANAGER") {
    redirect("/dashboard/manager");
  }

  redirect("/dashboard/employee");

  // // Fetch the user's requests
  // const employeeId = parseInt(session.user.id, 10);
  // const requests = await prisma.request.findMany({
  //   where: { employeeId: employeeId },
  //   include: {
  //     item: true, // Include the inventory item details
  //   },
  //   orderBy: { createdAt: "desc" },
  // });

  // // Check if user has an active request
  // const hasActiveRequest = requests.some(
  //   (req) => req.status === "PENDING_MANAGER" || req.status === "APPROVED",
  // );

  // return (
  //   <div className="p-8">
  //     <h1 className="mb-6 text-2xl font-bold">My Requests</h1>

  //     {/* Show the request form only if no active request */}
  //     {/* {!hasActiveRequest && <RequestForm />} */}
  //     <RequestForm />

  //     {/* Show request history */}
  //     <div className="mt-8">
  //       <h2 className="mb-4 text-xl font-semibold">Request History</h2>
  //       {requests.length === 0 ? (
  //         <p className="text-gray-500">
  //           You haven&apos;t made any requests yet.
  //         </p>
  //       ) : (
  //         <table className="w-full border-collapse border border-gray-300">
  //           <thead className="bg-gray-100">
  //             <tr>
  //               <th className="border border-gray-300 px-4 py-2 text-left">
  //                 Item
  //               </th>
  //               <th className="border border-gray-300 px-4 py-2 text-left">
  //                 Justification
  //               </th>
  //               <th className="border border-gray-300 px-4 py-2 text-left">
  //                 Status
  //               </th>
  //               <th className="border border-gray-300 px-4 py-2 text-left">
  //                 Date
  //               </th>
  //             </tr>
  //           </thead>
  //           <tbody>
  //             {requests.map((req) => (
  //               <tr key={req.id} className="hover:bg-gray-50">
  //                 <td className="border border-gray-300 px-4 py-2">
  //                   {req.item.name}
  //                 </td>
  //                 <td className="border border-gray-300 px-4 py-2">
  //                   {req.justification}
  //                 </td>
  //                 <td className="border border-gray-300 px-4 py-2">
  //                   <span
  //                     className={`rounded px-2 py-1 text-sm ${getStatusColor(req.status)}`}
  //                   >
  //                     {req.status}
  //                   </span>
  //                 </td>
  //                 <td className="border border-gray-300 px-4 py-2">
  //                   {new Date(req.createdAt).toLocaleDateString()}
  //                 </td>
  //                 <td className="border border-gray-300 px-4 py-2">
  //                   <Link
  //                     href={`/requests/${req.id}`}
  //                     className="text-blue-600 hover:underline"
  //                   >
  //                     {req.item.name}
  //                   </Link>
  //                 </td>
  //               </tr>
  //             ))}
  //           </tbody>
  //         </table>
  //       )}
  //     </div>
  //   </div>
  // );
}

// Helper function for status colors
// function getStatusColor(status: string) {
//   switch (status) {
//     case "PENDING_MANAGER":
//       return "bg-yellow-100 text-yellow-800";
//     case "APPROVED":
//       return "bg-blue-100 text-blue-800";
//     case "FULFILLED":
//       return "bg-green-100 text-green-800";
//     case "REJECTED":
//       return "bg-red-100 text-red-800";
//     default:
//       return "bg-gray-100 text-gray-800";
//   }
// }
