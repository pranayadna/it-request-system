import { auth, signOut } from "@/lib/auth";
import Header from "@/components/layout/Header";
import BottomNav from "@/components/layout/BottomNav";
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
      {/* Bottom padding keeps content clear of the mobile tab bar */}
      <main className="flex-1 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-16">
        {children}
      </main>
      <BottomNav role={session.user.role} />
    </>
  );
}
