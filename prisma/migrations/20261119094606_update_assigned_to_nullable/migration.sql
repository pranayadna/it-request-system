-- DropForeignKey
ALTER TABLE "UnitItem" DROP CONSTRAINT "UnitItem_assignedId_fkey";

-- AlterTable
ALTER TABLE "UnitItem" ALTER COLUMN "assignedId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "UnitItem" ADD CONSTRAINT "UnitItem_assignedId_fkey" FOREIGN KEY ("assignedId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
