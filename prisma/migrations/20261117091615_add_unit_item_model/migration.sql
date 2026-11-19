-- CreateEnum
CREATE TYPE "InventoryItemStatus" AS ENUM ('OUT_OF_STOCK', 'LOW_STOCK', 'IN_STOCK');

-- CreateEnum
CREATE TYPE "UnitStatus" AS ENUM ('RETIRED', 'IN_REPAIR', 'ASSIGNED', 'IN_STOCK');

-- CreateEnum
CREATE TYPE "RetiredReason" AS ENUM ('TOO_BROKEN', 'LOST_STOLEN', 'TOO_OLD', 'SOLD_DONATED');

-- AlterTable
ALTER TABLE "InventoryItem" ADD COLUMN     "status" "InventoryItemStatus" NOT NULL DEFAULT 'IN_STOCK';

-- CreateTable
CREATE TABLE "UnitItem" (
    "id" SERIAL NOT NULL,
    "status" "UnitStatus" NOT NULL DEFAULT 'IN_STOCK',
    "retiredReason" "RetiredReason" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "unitId" INTEGER NOT NULL,
    "assignedId" INTEGER NOT NULL,

    CONSTRAINT "UnitItem_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UnitItem" ADD CONSTRAINT "UnitItem_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "InventoryItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UnitItem" ADD CONSTRAINT "UnitItem_assignedId_fkey" FOREIGN KEY ("assignedId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
