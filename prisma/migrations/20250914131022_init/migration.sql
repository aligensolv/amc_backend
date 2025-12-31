/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Manager` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Manager` table. All the data in the column will be lost.
  - Added the required column `updated_at` to the `Manager` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."ManagerRole" AS ENUM ('super_admin', 'admin');

-- AlterTable
ALTER TABLE "public"."Manager" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "connected_email" TEXT,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "last_login_at" TIMESTAMP(3),
ADD COLUMN     "role" "public"."ManagerRole" NOT NULL DEFAULT 'admin',
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "public"."ManagerPermission" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manager_id" INTEGER NOT NULL,

    CONSTRAINT "ManagerPermission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."ManagerPermission" ADD CONSTRAINT "ManagerPermission_manager_id_fkey" FOREIGN KEY ("manager_id") REFERENCES "public"."Manager"("id") ON DELETE CASCADE ON UPDATE CASCADE;
