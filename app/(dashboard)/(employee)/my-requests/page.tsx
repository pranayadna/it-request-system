import { RequestStatus } from "@/app/generated/prisma/enums";
import PageTitle from "@/components/layout/PageTitle";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { getRequests, getRequestsTotal } from "@/lib/data/employee";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ActiveRequestsCard from "@/components/catalog/ActiveRequestsCard";
import MonitorIcon from "@/components/icon/MonitorIcon";
import { Badge } from "@/components/ui/badge";
import {
  formatDate,
  getCategoryIcon,
  statsCards,
  STATUS_CONFIG,
  STATUS_SHORT_MESSAGES,
} from "@/lib/utils";
import RequestDetailsCard from "@/components/my-request/RequestDetailsCard";
import SuccessIcon from "@/components/icon/CheckmarkIcon";
import { request } from "http";
import MyRequestClient from "@/components/my-request/MyRequestClient";
import CardList from "@/components/CardList";

const items = [
  { id: 1, name: "MacBook Pro 16", category: "Laptop", stock: 5 },
  { id: 2, name: "Samsung Galaxy A57", category: "Phone", stock: 7 },
  { id: 3, name: "Dell Monitor", category: "Monitor", stock: 10 },
];

export default async function Page() {
  // console.log(stats.map(async (s) => 1)), this return promises

  // use this to avoid return promises inside jsx
  const requestStats = await Promise.all(
    statsCards.map((s) => getRequestsTotal(s.status)),
  );

  const requests = await getRequests();

  console.log("requests details:", requests);

  return (
    <main>
      <PageTitle
        eyebrow="MY REQUESTS"
        title="Track your equipment"
        buttonLabel="+ New request"
        buttonHref="/catalog"
      />

      <CardList stats={requestStats} />

      <MyRequestClient requests={requests} />
    </main>
  );
}
