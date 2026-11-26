/*
  Warnings:

  - The values [DRAFT] on the enum `RequestStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "RequestStatus_new" AS ENUM ('PENDING_MANAGER', 'APPROVED', 'REJECTED', 'FULFILLED');
ALTER TABLE "public"."Request" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Request" ALTER COLUMN "status" TYPE "RequestStatus_new" USING ("status"::text::"RequestStatus_new");
ALTER TABLE "RequestHistory" ALTER COLUMN "oldStatus" TYPE "RequestStatus_new" USING ("oldStatus"::text::"RequestStatus_new");
ALTER TABLE "RequestHistory" ALTER COLUMN "newStatus" TYPE "RequestStatus_new" USING ("newStatus"::text::"RequestStatus_new");
ALTER TYPE "RequestStatus" RENAME TO "RequestStatus_old";
ALTER TYPE "RequestStatus_new" RENAME TO "RequestStatus";
DROP TYPE "public"."RequestStatus_old";
ALTER TABLE "Request" ALTER COLUMN "status" SET DEFAULT 'PENDING_MANAGER';
COMMIT;
