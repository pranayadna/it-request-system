import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function HomePage() {
  // const session = await auth();

  // if (!session) redirect("/login");

  // console.log("role:", session.user.role);

  // if (session.user.role === "MANAGER") {
  //   redirect("/dashboard/manager");
  // } else if (session.user.role === "IT_ADMIN") {
  //   redirect("/dashboard/it-admin");
  // } else {
  //   redirect("/dashboard/employee");
  // }

  return <h1>Root page</h1>;
}
