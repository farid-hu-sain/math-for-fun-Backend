/*
  Warnings:

  - You are about to drop the column `averageScore` on the `Profile` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Profile" DROP CONSTRAINT "Profile_userId_fkey";

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "averageScore",
ADD COLUMN     "currentStreak" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "highestScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "lastStudyAt" TIMESTAMP(3),
ADD COLUMN     "longestStreak" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "totalScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "totalStudyTime" INTEGER NOT NULL DEFAULT 0;

-- AddForeignKey
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
