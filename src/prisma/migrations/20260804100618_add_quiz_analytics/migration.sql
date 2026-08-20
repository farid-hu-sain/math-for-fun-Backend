/*
  Warnings:

  - The values [E] on the enum `OptionLabel` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[userId,topicId]` on the table `Analytics` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[educationLevelId,name]` on the table `Grade` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[questionId,label]` on the table `QuestionOption` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[gradeId,name]` on the table `Topic` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "AbilityLevel" AS ENUM ('NEEDS_IMPROVEMENT', 'BASIC', 'GOOD', 'EXCELLENT');

-- AlterEnum
BEGIN;
CREATE TYPE "OptionLabel_new" AS ENUM ('A', 'B', 'C', 'D');
ALTER TABLE "Question" ALTER COLUMN "correctAnswer" TYPE "OptionLabel_new" USING ("correctAnswer"::text::"OptionLabel_new");
ALTER TABLE "QuestionOption" ALTER COLUMN "label" TYPE "OptionLabel_new" USING ("label"::text::"OptionLabel_new");
ALTER TABLE "UserAnswer" ALTER COLUMN "selected" TYPE "OptionLabel_new" USING ("selected"::text::"OptionLabel_new");
ALTER TYPE "OptionLabel" RENAME TO "OptionLabel_old";
ALTER TYPE "OptionLabel_new" RENAME TO "OptionLabel";
DROP TYPE "public"."OptionLabel_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Analytics" DROP CONSTRAINT "Analytics_topicId_fkey";

-- DropForeignKey
ALTER TABLE "Analytics" DROP CONSTRAINT "Analytics_userId_fkey";

-- AlterTable
ALTER TABLE "Analytics" ALTER COLUMN "recommendation" SET DEFAULT '';

-- AlterTable
ALTER TABLE "QuizSession" ALTER COLUMN "totalQuestion" DROP DEFAULT;

-- CreateTable
CREATE TABLE "QuizAnalysis" (
    "id" TEXT NOT NULL,
    "quizId" TEXT NOT NULL,
    "abilityLevel" "AbilityLevel" NOT NULL,
    "summary" TEXT NOT NULL,
    "strengths" JSONB NOT NULL,
    "weaknesses" JSONB NOT NULL,
    "recommendations" JSONB NOT NULL,
    "suggestedTopics" JSONB NOT NULL,
    "suggestedDifficulty" "Difficulty",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "QuizAnalysis_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "QuizAnalysis_quizId_key" ON "QuizAnalysis"("quizId");

-- CreateIndex
CREATE INDEX "Analytics_userId_idx" ON "Analytics"("userId");

-- CreateIndex
CREATE INDEX "Analytics_topicId_idx" ON "Analytics"("topicId");

-- CreateIndex
CREATE UNIQUE INDEX "Analytics_userId_topicId_key" ON "Analytics"("userId", "topicId");

-- CreateIndex
CREATE UNIQUE INDEX "Grade_educationLevelId_name_key" ON "Grade"("educationLevelId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "QuestionOption_questionId_label_key" ON "QuestionOption"("questionId", "label");

-- CreateIndex
CREATE UNIQUE INDEX "Topic_gradeId_name_key" ON "Topic"("gradeId", "name");

-- AddForeignKey
ALTER TABLE "QuizAnalysis" ADD CONSTRAINT "QuizAnalysis_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "QuizSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Analytics" ADD CONSTRAINT "Analytics_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Analytics" ADD CONSTRAINT "Analytics_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
