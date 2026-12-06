import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";

type InventoryStatsProps = {
  stats: { label: string; value: number; style: string }[];
};

// Same card markup as components/CardList.tsx, but with inventory stats
export function InventoryStats({ stats }: InventoryStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mx-4 lg:mx-6">
      {stats.map((s) => (
        <Card key={s.label} className="overflow-hidden gap-0">
          <CardHeader className="mb-1">
            <CardTitle className="text-xs text-[#34363D] font-normal">
              {s.label}
            </CardTitle>
          </CardHeader>
          <CardContent className={`font-bold text-[26px] ${s.style}`}>
            {s.value}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
