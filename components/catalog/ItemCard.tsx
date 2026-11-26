import {
  Card,
  // CardAction,
  // CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { InventoryItem } from "@/app/generated/prisma/client";

// interface Item {
//   id: number;
//   name: string;
//   category: string;
//   totalStock: number;
//   availableStock: number;
//   status: string;
//   createdAt: Date;
//   updatedAt: Date;
// }

interface ItemCardProps {
  item: InventoryItem;
  onSelect: (item: InventoryItem | null) => void;
}

export default function ItemCard({ item, onSelect }: ItemCardProps) {
  const { name, availableStock } = item;

  return (
    <Card className="w-60 h-fit max-w-sm overflow-hidden pt-0">
      <div className="relative aspect-video w-full">
        <Image
          src="https://avatar.vercel.sh/shadcn1"
          alt="Event cover"
          fill
          sizes="240px"
          loading="eager"
          className="object-cover brightness-60 grayscale dark:brightness-40"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <Badge variant="secondary">{availableStock} in stock</Badge>
      </CardHeader>
      <CardFooter>
        <Button onClick={() => onSelect(item)} className="w-full">
          Request
        </Button>
      </CardFooter>
    </Card>
  );
}
