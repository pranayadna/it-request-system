import { RequestStatus } from "@/app/generated/prisma/enums";
import PageTitle from "@/components/layout/PageTitle";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { getRequestsTotal } from "@/lib/data/employee";

const stats: { status: RequestStatus; label: string; style: string }[] = [
  {
    status: "PENDING_MANAGER",
    label: "Waiting for Approval",
    style: "text-[#9A3A0C]",
  },
  {
    status: "APPROVED",
    label: "Approved, being prepared",
    style: "text-[#22367E]",
  },
  { status: "FULFILLED", label: "Fulfilled", style: "text-[#1C5531]" },
  { status: "REJECTED", label: "Rejected", style: "text-[#8E1F1F]" },
];

export default async function Page() {
  // console.log(stats.map(async (s) => 1)), this return promises

  // use this to avoid return promises inside jsx
  const totals = await Promise.all(
    stats.map((s) => getRequestsTotal(s.status)),
  );

  return (
    <main>
      <PageTitle
        eyebrow="MY REQUESTS"
        title="Track your equipment"
        buttonLabel="+ New request"
        buttonHref="/catalog"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mx-6">
        {stats.map((s, i) => {
          return (
            <Card key={s.label} className="overflow-hidden gap-0">
              <CardHeader className="mb-1">
                <CardTitle className="text-xs text-[#34363D] font-normal">
                  {s.label}
                </CardTitle>
              </CardHeader>
              <CardContent className={`font-bold text-[26px] ${s.style}`}>
                {totals[i]}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
