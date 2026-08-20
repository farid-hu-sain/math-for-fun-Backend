/*
  Warnings:

  - You are about to drop the `AIReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "TutorMessageRole" AS ENUM ('USER', 'ASSISTANT', 'SYSTEM');

-- CreateEnum
CREATE TYPE "TutorTopicSource" AS ENUM ('SYSTEM', 'AI_GENERATED', 'USER_CUSTOM');

-- CreateEnum
CREATE TYPE "TutorLevelMatch" AS ENUM ('MATCH', 'SLIGHTLY_ABOVE', 'FAR_ABOVE', 'BELOW_LEVEL', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "TutorValidationAction" AS ENUM ('START', 'START_WITH_WARNING', 'OFFER_FOUNDATION_PATH', 'ASK_CLARIFICATION');

-- CreateEnum
CREATE TYPE "TutorLearningGoal" AS ENUM ('LEARN_FROM_SCRATCH', 'UNDERSTAND_CONCEPT', 'EXAM_PREPARATION', 'PRACTICE_PROBLEMS', 'DISCUSS_PROBLEM');

-- CreateEnum
CREATE TYPE "TutorUnderstandingLevel" AS ENUM ('BEGINNER', 'BASIC', 'INTERMEDIATE', 'ADVANCED');

-- DropForeignKey
ALTER TABLE "AIReview" DROP CONSTRAINT "AIReview_questionId_fkey";

-- DropTable
DROP TABLE "AIReview";

-- CreateTable
CREATE TABLE "TutorTopic" (
    "id" TEXT NOT NULL,
    "educationLevelId" TEXT NOT NULL,
    "gradeId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "normalizedName" TEXT NOT NULL,
    "description" TEXT,
    "minimumEducationLevel" TEXT,
    "minimumGrade" INTEGER,
    "maximumGrade" INTEGER,
    "prerequisites" JSONB,
    "source" "TutorTopicSource" NOT NULL DEFAULT 'AI_GENERATED',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TutorTopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TutorMessage" (
    "id" TEXT NOT NULL,
    "sessionId" TEXT NOT NULL,
    "role" "TutorMessageRole" NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TutorMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TutorSession" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "educationLevelId" TEXT NOT NULL,
    "gradeId" TEXT NOT NULL,
    "tutorTopicId" TEXT,
    "customTopic" TEXT,
    "normalizedTopic" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "learningGoal" "TutorLearningGoal" NOT NULL,
    "understandingLevel" "TutorUnderstandingLevel" NOT NULL,
    "levelMatch" "TutorLevelMatch" NOT NULL,
    "validationAction" "TutorValidationAction" NOT NULL,
    "validationMessage" TEXT,
    "recommendedLevel" TEXT,
    "recommendedGrade" INTEGER,
    "prerequisites" JSONB,
    "summary" TEXT,
    "isSaved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TutorSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TutorTopic_educationLevelId_idx" ON "TutorTopic"("educationLevelId");

-- CreateIndex
CREATE INDEX "TutorTopic_gradeId_idx" ON "TutorTopic"("gradeId");

-- CreateIndex
CREATE INDEX "TutorTopic_isActive_idx" ON "TutorTopic"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "TutorTopic_gradeId_normalizedName_key" ON "TutorTopic"("gradeId", "normalizedName");

-- CreateIndex
CREATE INDEX "TutorMessage_sessionId_createdAt_idx" ON "TutorMessage"("sessionId", "createdAt");

-- CreateIndex
CREATE INDEX "TutorSession_userId_updatedAt_idx" ON "TutorSession"("userId", "updatedAt");

-- CreateIndex
CREATE INDEX "TutorSession_userId_isSaved_idx" ON "TutorSession"("userId", "isSaved");

-- CreateIndex
CREATE INDEX "TutorSession_gradeId_idx" ON "TutorSession"("gradeId");

-- CreateIndex
CREATE INDEX "TutorSession_tutorTopicId_idx" ON "TutorSession"("tutorTopicId");

-- AddForeignKey
ALTER TABLE "TutorTopic" ADD CONSTRAINT "TutorTopic_educationLevelId_fkey" FOREIGN KEY ("educationLevelId") REFERENCES "EducationLevel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorTopic" ADD CONSTRAINT "TutorTopic_gradeId_fkey" FOREIGN KEY ("gradeId") REFERENCES "Grade"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorMessage" ADD CONSTRAINT "TutorMessage_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "TutorSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSession" ADD CONSTRAINT "TutorSession_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSession" ADD CONSTRAINT "TutorSession_educationLevelId_fkey" FOREIGN KEY ("educationLevelId") REFERENCES "EducationLevel"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSession" ADD CONSTRAINT "TutorSession_gradeId_fkey" FOREIGN KEY ("gradeId") REFERENCES "Grade"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TutorSession" ADD CONSTRAINT "TutorSession_tutorTopicId_fkey" FOREIGN KEY ("tutorTopicId") REFERENCES "TutorTopic"("id") ON DELETE SET NULL ON UPDATE CASCADE;
