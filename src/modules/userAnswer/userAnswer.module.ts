import { Module } from "@nestjs/common";

import { PrismaService } from "src/database/prisma/prisma.service";

import { UserAnswerController } from "./controllers/userAnswer.controller";
import { UserAnswerService } from "./services/userAnswer.service";
import { UserAnswerRepository } from "./repository/userAnswer.repository";
import { QuestionModule } from "../question/question.module";
import { QuizQuestionModule } from "../quizQuestion/quizQuestion.module";

@Module({
  imports: [
    QuestionModule,
    QuizQuestionModule
  ],
  controllers: [UserAnswerController],
  providers: [
    PrismaService,
    UserAnswerRepository,
    UserAnswerService,
  ],
  exports: [
    UserAnswerRepository,
    UserAnswerService,
  ],
})
export class UserAnswerModule {}