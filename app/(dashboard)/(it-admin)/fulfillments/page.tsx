import PageTitle from "@/components/layout/PageTitle";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import { FulfillTable } from "./FulfillTable";

export default async function ITAdminDashboard() {
  const session = await auth();

  if (!session) {
    return;
  }

  if (session.user.role !== "IT_ADMIN") {
    redirect("/unauthorized");
  }

  const fulfillRequests = await prisma.request.findMany({
    where: { status: "APPROVED" },
    include: {
      employee: true,
      item: true,
      requestHistories: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <PageTitle eyebrow="APPROVED REQUESTS" title="Fulfillment queue" />

      <FulfillTable requests={fulfillRequests} />
    </main>
  );
}
