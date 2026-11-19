-- DropForeignKey
ALTER TABLE "UnitItem" DROP CONSTRAINT "UnitItem_unitId_fkey";

-- AddForeignKey
ALTER TABLE "UnitItem" ADD CONSTRAINT "UnitItem_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "InventoryItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
