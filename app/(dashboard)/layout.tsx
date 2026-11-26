import { auth, signOut } from "@/lib/auth";
import Header from "../../components/layout/Header";
import { redirect } from "next/navigation";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default async function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = await auth();

  if (!session) redirect("/login");

  async function handleSignOut() {
    "use server";
    await signOut({ redirectTo: "/login" }); // move to server actions
  }

  return (
    <>
      <Header session={session} onSignOut={handleSignOut} />
      <main className="h-full mb-16">{children}</main>
    </>
  );
}
