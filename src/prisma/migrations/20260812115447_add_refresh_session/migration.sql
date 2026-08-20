/*
  Warnings:

  - You are about to drop the `Analytics` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `EducationLevel` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Favorite` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Grade` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Profile` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Question` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `QuestionOption` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `QuizAnalysis` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `QuizQuestion` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `QuizSession` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Result` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Topic` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TutorMessage` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TutorSession` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TutorTopic` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UserAnswer` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Analytics" DROP CONSTRAINT "Analytics_topicId_fkey";

-- DropForeignKey
ALTER TABLE "Analytics" DROP CONSTRAINT "Analytics_userId_fkey";

-- DropForeignKey
ALTER TABLE "Favorite" DROP CONSTRAINT "Favorite_questionId_fkey";

-- DropForeignKey
ALTER TABLE "Favorite" DROP CONSTRAINT "Favorite_userId_fkey";

-- DropForeignKey
ALTER TABLE "Grade" DROP CONSTRAINT "Grade_educationLevelId_fkey";

-- DropForeignKey
ALTER TABLE "Profile" DROP CONSTRAINT "Profile_favoriteGradeId_fkey";

-- DropForeignKey
ALTER TABLE "Profile" DROP CONSTRAINT "Profile_userId_fkey";

-- DropForeignKey
ALTER TABLE "Question" DROP CONSTRAINT "Question_topicId_fkey";

-- DropForeignKey
ALTER TABLE "QuestionOption" DROP CONSTRAINT "QuestionOption_questionId_fkey";

-- DropForeignKey
ALTER TABLE "QuizAnalysis" DROP CONSTRAINT "QuizAnalysis_quizId_fkey";

-- DropForeignKey
ALTER TABLE "QuizQuestion" DROP CONSTRAINT "QuizQuestion_questionId_fkey";

-- DropForeignKey
ALTER TABLE "QuizQuestion" DROP CONSTRAINT "QuizQuestion_quizId_fkey";

-- DropForeignKey
ALTER TABLE "QuizSession" DROP CONSTRAINT "QuizSession_gradeId_fkey";

-- DropForeignKey
ALTER TABLE "QuizSession" DROP CONSTRAINT "QuizSession_userId_fkey";

-- DropForeignKey
ALTER TABLE "Result" DROP CONSTRAINT "Result_quizId_fkey";

-- DropForeignKey
ALTER TABLE "Topic" DROP CONSTRAINT "Topic_gradeId_fkey";

-- DropForeignKey
ALTER TABLE "TutorMessage" DROP CONSTRAINT "TutorMessage_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "TutorSession" DROP CONSTRAINT "TutorSession_educationLevelId_fkey";

-- DropForeignKey
ALTER TABLE "TutorSession" DROP CONSTRAINT "TutorSession_gradeId_fkey";

-- DropForeignKey
ALTER TABLE "TutorSession" DROP CONSTRAINT "TutorSession_tutorTopicId_fkey";

-- DropForeignKey
ALTER TABLE "TutorSession" DROP CONSTRAINT "TutorSession_userId_fkey";

-- DropForeignKey
ALTER TABLE "TutorTopic" DROP CONSTRAINT "TutorTopic_educationLevelId_fkey";

-- DropForeignKey
ALTER TABLE "TutorTopic" DROP CONSTRAINT "TutorTopic_gradeId_fkey";

-- DropForeignKey
ALTER TABLE "UserAnswer" DROP CONSTRAINT "UserAnswer_questionId_fkey";

-- DropForeignKey
ALTER TABLE "UserAnswer" DROP CONSTRAINT "UserAnswer_quizId_fkey";

-- DropTable
DROP TABLE "Analytics";

-- DropTable
DROP TABLE "EducationLevel";

-- DropTable
DROP TABLE "Favorite";

-- DropTable
DROP TABLE "Grade";

-- DropTable
DROP TABLE "Profile";

-- DropTable
DROP TABLE "Question";

-- DropTable
DROP TABLE "QuestionOption";

-- DropTable
DROP TABLE "QuizAnalysis";

-- DropTable
DROP TABLE "QuizQuestion";

-- DropTable
DROP TABLE "QuizSession";

-- DropTable
DROP TABLE "Result";

-- DropTable
DROP TABLE "Topic";

-- DropTable
DROP TABLE "TutorMessage";

-- DropTable
DROP TABLE "TutorSession";

-- DropTable
DROP TABLE "TutorTopic";

-- DropTable
DROP TABLE "User";

-- DropTable
DROP TABLE "UserAnswer";
