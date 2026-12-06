import { statsCardManager, statsCards } from "@/lib/utils";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";

type CardListProps = {
  stats: number[];
  rejected?: boolean;
  manager?: boolean;
};

export default function CardList({
  stats,
  rejected = true,
  manager = false,
}: CardListProps) {
  // Pair each card with its stat first, so filtering can't shift the indexes.
  const cards = statsCards
    .map((card, i) => ({ ...card, value: stats[i] }))
    .filter((card) => rejected || card.status !== "REJECTED");

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mx-4 lg:mx-6">
      {cards.map((s, i) => (
        <Card key={s.label} className="overflow-hidden gap-0">
          <CardHeader className="mb-1">
            <CardTitle className="text-xs text-[#34363D] font-normal">
              {manager ? (statsCardManager[i]?.label ?? s.label) : s.label}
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
