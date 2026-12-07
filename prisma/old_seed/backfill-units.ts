import "dotenv/config";
import { prisma } from "../../lib/db";
import { UnitStatus } from "@/app/generated/prisma/client";

async function main() {
  await prisma.$transaction(async (tx) => {
    await tx.unitItem.deleteMany();

    const items = await tx.inventoryItem.findMany({
      include: {
        units: true,
      },
    });
    console.log("items:", items);

    for (const item of items) {
      const missingUnits = item.totalStock - item.units.length;

      if (missingUnits <= 0) continue;

      await tx.unitItem.createMany({
        data: Array.from({ length: missingUnits }, () => ({
          unitId: item.id,
          status: UnitStatus.IN_STOCK,
        })),
      });

      console.log(`Created ${missingUnits} units for ${item.name}`);
    }
  });

  console.log("Backfill completed!");
}

main()
  .catch((error) => {
    console.error("Backfill failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
