import PageTitle from "@/components/layout/PageTitle";
import { getRequests, getRequestsTotal } from "@/lib/data/employee";
import { statsCards } from "@/lib/utils";
import MyRequestClient from "@/components/my-request/MyRequestClient";
import CardList from "@/components/CardList";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [requestStats, requests] = await Promise.all([
    Promise.all(statsCards.map((s) => getRequestsTotal(s.status))),
    getRequests(),
  ]);

  return (
    <>
      <PageTitle
        eyebrow="MY REQUESTS"
        title="Track your equipment"
        buttonLabel="New request"
        buttonHref="/catalog"
        hideButtonOnMobile
      />

      {/* Phones use the Open / Closed tab counts instead of the stat cards */}
      <div className="hidden lg:block">
        <CardList stats={requestStats} />
      </div>

      <MyRequestClient requests={requests} />
    </>
  );
}
