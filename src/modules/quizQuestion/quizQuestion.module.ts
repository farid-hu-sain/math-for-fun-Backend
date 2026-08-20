import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { QuizQuestionController } from "./controllers/quizQuestion.controller";
import { QuizQuestionService } from "./services/quizQuestion.service";
import { QuizQuestionRepository } from "./repository/quizQuestion.repository";

@Module({
  controllers: [QuizQuestionController],
  providers: [
    PrismaService,
    QuizQuestionRepository,
    QuizQuestionService,
  ],
  exports: [
    QuizQuestionService,
    QuizQuestionRepository,
  ],
})
export class QuizQuestionModule {}