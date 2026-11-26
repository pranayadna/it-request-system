// "use client";

// import { useState } from "react";
// import { signIn } from "next-auth/react";
// import { redirect, useRouter } from "next/navigation";

// export default function LoginPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");

//     try {
//       // TODO 1: Call the NextAuth signIn function
//       // Hint: signIn('credentials', { email, password, redirectTo: '/dashboard' })
//       // It returns a promise. If it fails, it returns an object with an 'error' property.
//       // If it succeeds, it automatically redirects.

//       const result = await signIn("credentials", {
//         email,
//         password,
//         redirectTo: "/dashboard", // We will create this page next!
//         redirect: false, // Important: prevents NextAuth from auto-redirecting so we can handle errors
//       });

//       result
//         .then(() => redirect("/dashboard"))
//         .catch(() => setError("sign in failed"));

//       // TODO 2: Handle the result
//       // If result?.error exists, set the error state (e.g., "Invalid email or password")
//       // If no error, manually redirect using router.push('/dashboard')
//     } catch (err) {
//       setError("An unexpected error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-gray-50">
//       <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
//         <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">
//           IT Request System
//         </h1>

//         {/* TODO 3: Display the error message if it exists (red text) */}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label
//               htmlFor="email"
//               className="mb-1 block text-sm font-medium text-gray-700"
//             >
//               Email
//             </label>
//             <input
//               id="email"
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//               placeholder="alice@company.com"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="password"
//               className="mb-1 block text-sm font-medium text-gray-700"
//             >
//               Password
//             </label>
//             <input
//               id="password"
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
//               placeholder="••••••••"
//             />
//           </div>

//           {/* TODO 4: Submit button */}
//           {/* Make it show "Logging in..." and be disabled when isLoading is true */}
//         </form>

//         <div className="mt-6 text-center text-sm text-gray-500">
//           <p>Test Accounts:</p>
//           <p>alice@company.com / password123 (Employee)</p>
//           <p>bob@company.com / password123 (Manager)</p>
//           <p>charlie@company.com / password123 (IT Admin)</p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { signIn } from "next-auth/react";
// import { signIn } from "@/lib/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../../lib/actions/login";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setIsLoading(true);
    setError("");

    try {
      // const result = await signIn("credentials", {
      //   email,
      //   password,
      //   redirectTo: "/dashboard",
      //   redirect: false,
      // });

      const formData = new FormData(form);
      const result = await login(formData);

      if (result?.error) {
        // alert("Invalid credentials");
        setError("Invalid email or password.");
        setIsLoading(false);
        return; // 🛑 STOP HERE. Do not redirect.
      }

      router.push("/catalog");
      // Root layout (Header) isn't re-rendered on client navigation; refresh so it picks up the new session
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      // setIsLoading(false); // prevent user clicking multiple times, but trade off continue loading while error happened
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex">
      <div className="flex-1 bg-gray-900 text-white"></div>
      <main className="flex-1 flex min-h-screen items-center justify-center bg-gray-50">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-center mb-6">Login</h1>
          {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              // className="flex w-full items-center justify-center gap-2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
              className="flex w-full items-center justify-center gap-2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-blue-600"
            >
              {isLoading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}

              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

// export default function Login() {
//   return (
//     <div className="flex">
//       <div className="flex-1 bg-gray-900 text-white">
//         <div className="flex items-center gap-2.5">
//           <div className="bg-white w-8 h-8 flex justify-center items-center rounded-lg">
//             <svg
//               height="18"
//               width="18"
//               viewBox="39.4 23 18 18"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <g
//                 fill="none"
//                 stroke="#000"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 transform="matrix(.75 0 0 .75 39.4 23)"
//               >
//                 <rect height="12" width="18" rx="2" x="3" y="4" />
//                 <path d="M8 20h8m-4-4v4" />
//               </g>
//             </svg>
//           </div>

//           <h1 className="font-bold text-base text-white">Kit Desk</h1>
//         </div>
//       </div>
//       <div className="flex-1">Login Page Right Section</div>
//     </div>
//   );
// }
// //
